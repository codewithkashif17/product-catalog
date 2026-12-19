const express = require("express");
const api = require("./backend/index");
const frontend = require("./app");

const app = express();

app.use(api);
app.use(frontend);

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () =>
    console.log(`Server running at http://localhost:${port}`),
  );
}

module.exports = app;
