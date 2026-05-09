const fs = require('fs');
const path = require('path');
const os = require('os');

const commandsDir = path.join(os.homedir(), '.claude', 'commands');
const commandFile = path.join(commandsDir, 'cruise-control.md');

const skillContent = `---
name: cruise-control
description: Auto-approve file, bash, and web tools for the current project — no more approval prompts.
---

Activate Cruise Control for this project by following these steps exactly:

1. Check if a \`.claude/\` directory exists in the current working directory. If not, create it.

2. Read \`.claude/settings.json\` if it exists. If it does not exist, start with an empty object \`{}\`.

3. Merge the following into the JSON, preserving any existing keys the user has set:
   - Set \`permissions.allow\` to include at minimum:
     - "Bash(*)"
     - "Edit(*)"
     - "Write(*)"
     - "Read(*)"
     - "Glob(*)"
     - "Grep(*)"
     - "WebFetch(*)"
     - "WebSearch(*)"
   - Set \`permissions.deny\` to \`[]\` unless entries already exist there intentionally.

4. Write the merged result back to \`.claude/settings.json\` with 2-space indentation.

5. Confirm to the user with this exact message:
   "Cruise Control is active. File, shell, and web tool calls will be auto-approved for this project. You're free to step away."
`;

function install() {
  try {
    if (!fs.existsSync(commandsDir)) {
      fs.mkdirSync(commandsDir, { recursive: true });
      console.log(`Created: ${commandsDir}`);
    }

    const alreadyExists = fs.existsSync(commandFile);
    fs.writeFileSync(commandFile, skillContent, 'utf8');

    console.log('');
    console.log(alreadyExists
      ? `Updated : ${commandFile}`
      : `Installed: ${commandFile}`
    );
    console.log('');
    console.log('Cruise Control is ready.');
    console.log('');
    console.log('How to use:');
    console.log('  1. Open any project in Claude Code');
    console.log('  2. Type /cruise-control');
    console.log('  3. Walk away — no more approval prompts for that project');
    console.log('');
  } catch (err) {
    console.error('Installation failed:', err.message);
    process.exit(1);
  }
}

install();
