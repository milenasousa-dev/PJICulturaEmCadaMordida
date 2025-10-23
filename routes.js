const path = require("path");
const povosData = require("./povosData");

const VIEWS_ROOT = path.join(__dirname, "views");

module.exports = function (app) {
  app.get("/", (req, res) => {
    res.sendFile("index.html", { root: VIEWS_ROOT });
  });

  app.get("/povos", (req, res) => {

    const povosArray = Object.values(povosData);

    res.render("povos", {
      povos: povosArray,
      title: "Lista de Povos",
      imageBasePath: "/imagem/",
    });
  });

  app.get("/receitas", (req, res) => {
    const todasReceitas = Object.values(povosData).flatMap((povo) =>
      povo.receitas.map((receita) => ({
        ...receita,
        nomePovo: povo.nome, 
      }))
    );

    res.render("receitas", {
      receitas: todasReceitas,
      title: "Lista de Receitas",
      imageBasePath: "/imagem/",
    });
  });

  app.get("/sobre", (req, res) => {
    res.sendFile("sobre.html", { root: VIEWS_ROOT });
  });

  app.get("/livro", (req, res) => {
    res.sendFile("livro.html", { root: VIEWS_ROOT });
  });

  app.use((req, res, next) => {
    res.status(404).send("Página não encontrada!");
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Erro interno do servidor!");
  });
};
