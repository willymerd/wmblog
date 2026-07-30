import { defineType, defineField } from 'sanity';

// Popular programming languages for syntax highlighting
const languages = [
  { title: 'JavaScript', value: 'javascript' },
  { title: 'TypeScript', value: 'typescript' },
  { title: 'HTML', value: 'html' },
  { title: 'CSS', value: 'css' },
  { title: 'SCSS/Sass', value: 'scss' },
  { title: 'JSON', value: 'json' },
  { title: 'Markdown', value: 'markdown' },
  { title: 'Python', value: 'python' },
  { title: 'Java', value: 'java' },
  { title: 'C#', value: 'csharp' },
  { title: 'C++', value: 'cpp' },
  { title: 'C', value: 'c' },
  { title: 'PHP', value: 'php' },
  { title: 'Ruby', value: 'ruby' },
  { title: 'Go', value: 'go' },
  { title: 'Rust', value: 'rust' },
  { title: 'Swift', value: 'swift' },
  { title: 'Kotlin', value: 'kotlin' },
  { title: 'Dart', value: 'dart' },
  { title: 'R', value: 'r' },
  { title: 'SQL', value: 'sql' },
  { title: 'Shell/Bash', value: 'bash' },
  { title: 'PowerShell', value: 'powershell' },
  { title: 'YAML', value: 'yaml' },
  { title: 'TOML', value: 'toml' },
  { title: 'XML', value: 'xml' },
  { title: 'GraphQL', value: 'graphql' },
  { title: 'Dockerfile', value: 'dockerfile' },
  { title: 'Nginx', value: 'nginx' },
  { title: 'Apache', value: 'apache' },
  { title: 'Lua', value: 'lua' },
  { title: 'Perl', value: 'perl' },
  { title: 'Scala', value: 'scala' },
  { title: 'Clojure', value: 'clojure' },
  { title: 'Haskell', value: 'haskell' },
  { title: 'Elixir', value: 'elixir' },
  { title: 'Erlang', value: 'erlang' },
  { title: 'F#', value: 'fsharp' },
  { title: 'OCaml', value: 'ocaml' },
  { title: 'Vim', value: 'vim' },
  { title: 'LaTeX', value: 'latex' },
  { title: 'Makefile', value: 'makefile' },
  { title: 'CMake', value: 'cmake' },
  { title: 'Assembly', value: 'assembly' },
  { title: 'MATLAB', value: 'matlab' },
  { title: 'Julia', value: 'julia' },
  { title: 'Groovy', value: 'groovy' },
  { title: 'Objective-C', value: 'objectivec' },
  { title: 'Plain Text', value: 'text' },
];

export const codeBlock = defineType({
  name: 'codeBlock',
  title: 'Code Block',
  type: 'object',
  icon: () => '💻',
  fields: [
    defineField({
      name: 'language',
      title: 'Programming Language',
      type: 'string',
      options: {
        list: languages,
      },
      initialValue: 'javascript',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'code',
      title: 'Code',
      type: 'text',
      rows: 10,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'filename',
      title: 'Filename',
      type: 'string',
      description: 'Optional filename to display (e.g., "index.js", "styles.css")',
      placeholder: 'index.js',
    }),
    defineField({
      name: 'highlightLines',
      title: 'Highlight Lines',
      type: 'string',
      description: 'Comma-separated line numbers to highlight (e.g., "1,3,5-7")',
      placeholder: '1,3,5-7',
    }),
    defineField({
      name: 'showLineNumbers',
      title: 'Show Line Numbers',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'allowCopy',
      title: 'Allow Copy to Clipboard',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Optional caption or description for the code block',
    }),
  ],
  preview: {
    select: {
      language: 'language',
      code: 'code',
      filename: 'filename',
    },
    prepare(selection) {
      const { language, code, filename } = selection;
      const codePreview = code ? code.substring(0, 50) + (code.length > 50 ? '...' : '') : 'No code';
      
      return {
        title: filename || `${language.charAt(0).toUpperCase() + language.slice(1)} Code`,
        subtitle: codePreview,
        media: () => '💻',
      };
    },
  },
});