const fs = require("fs");
const filePath = "./data.json";

function readLocations() {
  if (!fs.existsSync(filePath)) return {};
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeLocations(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function addLocation(chatId, latitude, longitude) {
  const locations = readLocations();
  if (!locations[chatId]) locations[chatId] = [];
  locations[chatId].push({ latitude, longitude });
  writeLocations(locations);
}

function getLocations(chatId) {
  const locations = readLocations();
  return locations[chatId] || [];
}

function clearLocations(chatId) {
  const locations = readLocations();
  delete locations[chatId];
  writeLocations(locations);
}

function removeLocation(chatId, index) {
  const locations = readLocations();
  if (locations[chatId] && locations[chatId][index] !== undefined) {
    locations[chatId].splice(index, 1);
    writeLocations(locations);
  }
}

module.exports = { addLocation, getLocations, clearLocations, removeLocation };
