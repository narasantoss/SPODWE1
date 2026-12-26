# EmpregaElas

Site de vagas de emprego e cursos voltado para mulheres, com uma área para candidatas e outra para empresas.

Projeto da disciplina de Desenvolvimento Web 1 (SPODWE1), do curso de Análise e Desenvolvimento de Sistemas do IFSP, Campus São Paulo, no 2º semestre de 2026. O trabalho sorteava um tema por grupo, e o nosso foi "Vagas de Emprego".

![Página inicial do EmpregaElas](docs/home.jpg)

## O que tem no site

- **Páginas públicas:** início, vagas, cursos, blog, para empresas, quem somos e cadastro
- **Área da candidata:** vagas, vagas salvas e perfil
- **Área da empresa:** painel com gráfico, cadastro de vaga, vagas cadastradas e perfil

É só front-end, como o trabalho pedia. Não existe servidor nem banco de dados, então login, candidatura e publicação de vaga são demonstrações da interface.

### Busca de vagas, com filtros

![Página de vagas](docs/vagas.jpg)

### Cursos

![Página de cursos](docs/cursos.jpg)

## Tecnologias

- HTML, CSS e JavaScript
- Bootstrap 5.3 e Bootstrap Icons
- Chart.js, no gráfico do painel da empresa
- Masonry, no layout de cartões

## Onde olhar no código

| O quê | Onde |
|---|---|
| Validação do cadastro e resumo dos dados em um modal | `cadastro.html` e `scripts.js` |
| Busca, filtros e ordenação de vagas | `vagas.html` e `scripts.js` |
| Tabelas do blog carregadas de um JSON via AJAX (`XMLHttpRequest`) | `blog.html`, `scripts.js` e `tabela.json` |
| Estilos próprios, além do Bootstrap | `styles.css` |

## Como rodar

As tabelas do blog são carregadas via AJAX, e o navegador costuma bloquear isso quando o arquivo é aberto com dois cliques. Por isso, use um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`. No VS Code, a extensão Live Server também funciona. É preciso internet para carregar os ícones e o gráfico.

## Autoras

- [Nara dos Santos Pereira](https://github.com/narasantoss)
- [Wemilly Queiroz Vieira Carvalho](https://github.com/1999-milly)

Professor: Leonardo Bertholdo
