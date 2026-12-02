import express from 'express';
const app = express();
app.use(express.static('public'));

 function validateGenre(req, res, next) {
   if (!req.query.genre) {
     return res.send('Genre is required');
   }
   next();
 }

 function handleSearch(req, res) {
   res.send(`Searching for genre: ${req.query.genre}`);
 }

 app.get('/search', validateGenre, handleSearch);
app.listen(3000, () => console.log('Server running on port 3000'));
