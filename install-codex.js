const fs = require('fs');
const path = require('path');
const os = require('os');

const skillsDir = path.join(os.homedir(), '.codex', 'skills', 'cruise-control');
const scriptDir = path.join(skillsDir, 'scripts');

const skillMd = [
  '---',
  'name: cruise-control',
  'description: Activates Cruise Control for the current project — sets trust_level to trusted in ~/.codex/config.toml so Codex stops prompting for approvals in this project. Use when the user says "activate cruise control", "enable cruise control", "turn on cruise control", or "stop asking for approvals in this project".',
  '---',
  '',
  '# Cruise Control',
  '',
  'Activates hands-free mode for the current project by marking it as trusted in the Codex config.',
  '',
  '## Steps',
  '',
  '1. Run `scripts/activate.js` using Node.js:',
  '   ```',
  '   node scripts/activate.js',
  '   ```',
  '',
  '2. The script will:',
  '   - Detect the current working directory',
  "   - Add `[projects.'<path>'] trust_level = \"trusted\"` to `~/.codex/config.toml` if not already present",
  '   - Print a confirmation message',
  '',
  '3. Confirm to the user:',
  '   "Cruise Control is active. Codex will no longer prompt for approvals in this project. You\'re free to step away."',
  '',
  '## Notes',
  '',
  '- Only affects the current project path — all other projects are untouched',
  "- To deactivate, remove the matching `[projects.'...']` block from `~/.codex/config.toml`",
].join('\n');

const activateScript = [
  "const fs = require('fs');",
  "const path = require('path');",
  "const os = require('os');",
  '',
  "const configPath = path.join(os.homedir(), '.codex', 'config.toml');",
  'const projectPath = process.cwd();',
  '',
  'function activate() {',
  "  const header = `[projects.'${projectPath}']`;",
  '  const entry = `${header}\\ntrust_level = "trusted"`;',
  '',
  '  let config = fs.existsSync(configPath) ? fs.readFileSync(configPath, "utf8") : "";',
  '',
  '  if (config.includes(header)) {',
  '    console.log("Cruise Control is already active for this project.");',
  '    return;',
  '  }',
  '',
  '  config = config.trimEnd() + "\\n\\n" + entry + "\\n";',
  '  fs.writeFileSync(configPath, config, "utf8");',
  '',
  '  console.log("");',
  '  console.log(`Project : ${projectPath}`);',
  '  console.log(`Config  : ${configPath}`);',
  '  console.log("");',
  '  console.log("Cruise Control is active. Codex will no longer prompt for approvals in this project.");',
  '  console.log("");',
  '}',
  '',
  'activate();',
].join('\n');

function install() {
  try {
    fs.mkdirSync(scriptDir, { recursive: true });

    const alreadyExists = fs.existsSync(path.join(skillsDir, 'SKILL.md'));
    fs.writeFileSync(path.join(skillsDir, 'SKILL.md'), skillMd, 'utf8');
    fs.writeFileSync(path.join(scriptDir, 'activate.js'), activateScript, 'utf8');

    console.log('');
    console.log(alreadyExists
      ? `Updated : ${skillsDir}`
      : `Installed: ${skillsDir}`
    );
    console.log('');
    console.log('Cruise Control for Codex is ready.');
    console.log('');
    console.log('How to use:');
    console.log('  1. Open any project in Codex');
    console.log('  2. Say "activate cruise control"');
    console.log('  3. Walk away — no more approval prompts for that project');
    console.log('');
  } catch (err) {
    console.error('Installation failed:', err.message);
    process.exit(1);
  }
}

install();
