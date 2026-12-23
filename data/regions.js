'use strict';

const anadolu = require('./regions_anadolu');
const avrupa = require('./regions_avrupa');
const otoyol = require('./regions_otoyol');

module.exports = [
  ...anadolu,
  ...avrupa,
  ...otoyol
];
