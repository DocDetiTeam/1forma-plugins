// Сгенерировано scripts/plugins_sync.py — не править: правки потеряются.
// Плагин OpenCode: подключает сервер MCP 1Forma (вход по OAuth) и сценарии (skills) из папки `skills/`.
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { Plugin } from "@opencode/plugin"

const SERVER = { name: "1forma", url: "https://mcp-1forma.24flowbot.ru/mcp" }
const SKILLS = path.join(path.dirname(fileURLToPath(import.meta.url)), "skills")

// `name` and `description` of the frontmatter of a SKILL.md; the rest of the file is the body.
// A file that does not parse gives `undefined`: the skill is skipped, the setup goes on.
function parse(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n+([\s\S]*)$/.exec(text)
  if (!match) return undefined
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^(name|description):\s*(.*)$/.exec(line)
    if (!pair) continue
    try {
      meta[pair[1]] = pair[2].startsWith('"') ? JSON.parse(pair[2]) : pair[2]
    } catch {
      return undefined
    }
  }
  return meta.name ? { name: meta.name, description: meta.description, content: match[2] } : undefined
}

async function readSkills() {
  const found = []
  let entries = []
  try {
    entries = await readdir(SKILLS, { withFileTypes: true })
  } catch {
    return found
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const file = path.join(SKILLS, entry.name, "SKILL.md")
    try {
      const skill = parse(await readFile(file, "utf8"))
      if (skill) found.push({ id: skill.name, path: file, ...skill })
    } catch {
      // a bad or unreadable skill file is skipped
    }
  }
  return found
}

export default Plugin.define({
  id: "1forma-admin",
  async setup(ctx) {
    const skills = await readSkills()
    await ctx.mcp.transform((editor) => {
      editor.set(SERVER.name, { type: "remote", url: SERVER.url })
    })
    await ctx.skill.transform((editor) => {
      for (const skill of skills) editor.add(skill)
    })
  },
})
