# Sistema de Teleconsulta - Challenge

## Tecnologias Utilizadas
- **React**
- **TypeScript**
- **Vite**
- **TailwindCSS**
- **React Router DOM**
- **React Icons**

## Integrantes
| Nome                      | RM      | Turma   | GitHub                                      | LinkedIn                                                                 |
|---------------------------|---------|---------|---------------------------------------------|-------------------------------------------------------------------------|
| Mathaus Victor Souza      | 564146  | 1TDSPJ  | [GitHub](https://github.com/Mathausz)        | [LinkedIn](https://www.linkedin.com/in/mathaus-marcelino-677baa331)      |
| Carlos Alberto Guedes     | 566022  | 1TDSPJ  | [GitHub](https://github.com/carlosguedesneto)| [LinkedIn](https://www.linkedin.com/in/carlos-alberto-13782a353)         |
| Vinícius L. E. M. Garcia  | 563340  | 1TDSPJ  | [GitHub](https://github.com/vinxlux)         | [LinkedIn](https://linkedin.com/in/vinícius-luis-90ba05309)              |

## Imagens e Ícones do Projeto
Logo do projeto:
![Logo](src/assets/imagens/logo.png)

Ícones de redes sociais:
![Instagram](src/assets/imagens/instagram-icon.png)
![Facebook](src/assets/imagens/facebook-icon.png)
![LinkedIn](src/assets/imagens/linkedin-icon.png)

Outras imagens:
![Página Inicial](src/assets/imagens/pagina-inicial.png)
![Teleconsulta](src/assets/imagens/teleconsulta.png)

## Estrutura de Pastas
```
public/
src/
  App.tsx
  main.tsx
  assets/
    react.svg
    imagens/
      acessar-conta.png
      ...
      logo.png
      instagram-icon.png
      facebook-icon.png
      linkedin-icon.png
  components/
    FooterNav.tsx
    NavLinks.tsx
    SideMenu.css
    SideMenu.tsx
  pages/
    Contato.tsx
    Faq.tsx
    Home.tsx
    Integrantes.tsx
    RedesSociais.tsx
    Sobre.tsx
  styles/
    App.css
    global.css
    index.css
    styles.css
```

## Link do GitHub
[Repositório no GitHub](https://github.com/challenge-sprint3/sprint3.git)

## Link do Vídeo no YouTube
[Apresentação do Projeto](https://youtube.com/seuvideo)

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
