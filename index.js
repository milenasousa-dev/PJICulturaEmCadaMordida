const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/imagem", express.static(path.join(__dirname, "public", "imagem")));
const routes = require("./routes");
routes(app);

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Servidor Express rodando em http://localhost:${PORT}`);
  });
}

module.exports = app;
