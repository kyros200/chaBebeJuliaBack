const express = require('express');
const mainService = require("../services/mainService");

let route = express.Router();

route.get('/search', async (req, res) => {
  mainService.search(req.query)
  .then((data) => {
    res.status(200).json({success: true, ...data});
  })
  .catch((e) => {
    console.log(e)
    res.status(500).json({success: false, message: "something went wrong"})
  })
});

route.post('/criarPedido', async (req, res) => {
  mainService.criarPedido(req.body)
  .then((data) => {
    res.status(200).json({success: true, ...data});
  })
  .catch((e) => {
    console.log(e)
    res.status(500).json({success: false, message: "something went wrong"})
  })
});

module.exports = route;
