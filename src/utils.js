let lastID = 4;

function generateID() {
  lastID += 1;
  return lastID.toString();
}

export { generateID };