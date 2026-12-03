import { defineConfig } from 'oxfmt';

export const ignorePatterns: string[] = ['**/node_modules/**', '**/dist/**', '.idea/**', 'pnpm-lock.yaml'];

export default defineConfig({
    printWidth: 120,
    semi: true,
    insertFinalNewline: true,
    tabWidth: 4,
    useTabs: false,
    singleQuote: true,
    trailingComma: 'all',
    bracketSpacing: true,
    sortPackageJson: false,
    ignorePatterns,
});
