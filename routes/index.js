const routes = require('express').Router();
const controller = require('../controllers/lesson1');

routes.get('/', controller.brady);

module.exports = routes;