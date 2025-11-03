const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json([{
    id:1,
    name:"Poppy Bhai",
    salary:28000
  },{
    id:2,
    name:"Tushar",
    salary:30000
  },{
    id:3,
    name:"Aniket",
    salary:40000
  }]);
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

//C:/Users/OMKAR/OneDrive/Desktop/MEAN Stack/Node App