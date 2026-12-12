// github edit  : https://github.com/stopsopa/xx/edit/main/templates/xx.ts

// in order to run any xx command with custom export env var:
// (shopt -s expand_aliases; export ENVFILE=.env.ci; xx "docker up")

// 🚀 -
// ✅ -
// ⚙️  -
// 🗑️  -
// 🛑 -
// to call other xx commands from inside any xx command use:
//    shopt -s expand_aliases && source ~/.bashrc
// after that just do:
//   xx <command_name>
const S = "\\";
const GRAY = "\x1b[38;5;244m",
  BLACK = "\x1b[30m",
  RED = "\x1b[31m",
  GREEN = "\x1b[32m",
  YELLOW = "\x1b[33m",
  BLUE = "\x1b[34m",
  MAGENTA = "\x1b[35m",
  CYAN = "\x1b[36m",
  WHITE = "\x1b[37m",
  BOLD = "\x1b[1m",
  REVERSE = "\x1b[7m",
  RESET = "\x1b[0m";

const enter = `printf '\n${GREEN}Press Enter to continue (any other key exits)...${RESET}\n';old=$(stty -g);stty -icanon -echo
IFS= read -r -n1 k 2>/dev/null||IFS= read -r k;stty "$old"
[ -n "$k" ]&&exit 0;`;

const esc = `printf '\n${GREEN}Press any key to continue (Esc to exit)...${RESET}\n';old=$(stty -g);stty -icanon -echo
IFS= read -r -n1 k 2>/dev/null||IFS= read -r k;stty "$old"
[ "$k" = "$(printf '\\033')" ]&&exit 0;`;

type Command = {
  // required. Shell script, written to xx_generated.sh and executed with /bin/bash
  command: string;
  // default: name of the command. Shown under the menu for the selected row
  description?: string;
  // default: false = run straight away
  // true = ask "Run command?" first (XX_CONFIRM=false skips the question)
  confirm?: boolean;
  // default: false = executed with /bin/bash as a separate process
  // true = sourced in the current shell (cd, export, source venv/bin/activate stay after it ends)
  source?: boolean;
  // default: 0. Lower goes first: negative = top, positive = bottom
  // commands with the same order stay in the order of this file
  order?: number;
};

type Commands = Record<string, Command>;

type Ctx = {
  // arguments given after the name of the command: xx <name> [args]
  args: string[];
  // directory xx was called in
  cwd: string;
  // path of this file
  configPath: string;
};

export default (setup: Commands, ctx: Ctx): Commands => {
  return {
    help: {
      command: `
set -e
export NODE_OPTIONS=""

cat <<EEE

  🐙 GitHub: $(git ls-remote --get-url origin | awk '{\$1=\$1};1' | tr -d '\\n' | sed -E 's/git@github\\.com:([^/]+)\\/(.+)\\.git/https:\\/\\/github.com\\/\\1\\/\\2/g')

  🌐 GitHub Pages: https://stopsopa.github.io/ace-editor-webcomponent/

  💻 local dev server (node server.js / yarn start):
       http://localhost:3000
       http://localhost:3000/learning/

  🎨 prettier config: prettier.config.cjs (ignored paths: .prettierignore)

EEE
`,
      description: "What is this project: links and local urls",
      confirm: false,
    },
    [`build`]: {
      command: `
set -e
export NODE_OPTIONS=""

# the component has no build step, the only thing to prepare are links listed in hardlink.md (e.g. /cdn/ace)
node bash/hardlink/hardlink.ts hardlink.md --gitignore .gitignore
`,
      description: `prepare everything what is not committed: links listed in hardlink.md (the same as "hardlink")`,
    },
    [`hardlink`]: {
      command: `
set -e
export NODE_OPTIONS=""

cat <<EEE

NODE_OPTIONS= node bash/hardlink/hardlink.ts hardlink.md --gitignore .gitignore
NODE_OPTIONS= node bash/hardlink/hardlink.ts --help

EEE

node bash/hardlink/hardlink.ts hardlink.md --gitignore .gitignore
`,
      description: `create all links listed in hardlink.md (e.g. /cdn/ace) and add them to .gitignore, "build" does the same`,
    },
    [`style:check`]: {
      command: `
set -e
./node_modules/.bin/prettier --config prettier.config.cjs --check .
`,
      description: `prettier: check formatting of all files (fails if any file needs formatting)`,
      confirm: false,
    },
    [`style:fix`]: {
      command: `
set -e
./node_modules/.bin/prettier --config prettier.config.cjs --write .
`,
      description: `prettier: format all files in place`,
    },
    [`style:list`]: {
      command: `
set -e
./node_modules/.bin/prettier --config prettier.config.cjs --list-different .
`,
      description: `prettier: list files which need formatting`,
      confirm: false,
    },

    ...setup,
  };
};
