import tseslint from 'typescript-eslint';
import js from '@eslint/js';

export default tseslint.config(
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        // Игнорируем директории и Astro-файлы (проверяются через astro check)
        ignores: ['dist/**', '.astro/**', 'node_modules/**', '**/*.astro'],
    },
    {
        files: ['**/*.ts', '**/*.tsx'],
        rules: {
            // Разрешаем неиспользуемые переменные начинающиеся с _
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
        },
    }
);
