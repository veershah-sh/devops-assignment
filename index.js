const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('🚀 Hello from Node.js app deployed via Jenkins + Docker!');
});
app.get('/hello', (req, res) => {
  res.send('Hello from Monark Sharma!');
});
// Demo git changes
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Demo git changes 2
