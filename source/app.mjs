import {engine as exphbs} from 'express-handlebars'
import express from 'express'
import {fileURLToPath} from 'node:url'
import giphyApi from 'giphy-api'

if (!process.env.GIPHY_API_KEY) {
	throw new Error('Set GIPHY_API_KEY in .env or the server environment')
}

var PORT = process.env.PORT ?? 3000
var giphy = giphyApi({apiKey: process.env.GIPHY_API_KEY, https: true})
var app = express()
var viewsPath = fileURLToPath(new URL('./views', import.meta.url))
var publicPath = fileURLToPath(new URL('./public', import.meta.url))

app.engine('hbs', exphbs({defaultLayout: 'main', extname: '.hbs'}))
app.set('view engine', 'hbs')
app.set('views', viewsPath)
app.use(express.static(publicPath))

app.get('/', function (req, res) {
	var queryString = 'funny cat'
	if (req.query.term != '' && req.query.term != null) {
		queryString = req.query.term.toString()
	}
	giphy.search(queryString, function (err, response) {
		res.render('home', {gifs: response.data})
	})
})


app.get('/hello-world', function (req, res) {
	res.send('Hello World!')
})

app.get('/hello-gif', function (req, res) {
	var gifUrl = 'http://media2.giphy.com/media/gYBVM1igrlzH2/giphy.gif'
	res.render('hello-gif', {gifUrl: gifUrl})
})

app.get('/greetings/:name', function (req, res) {
	var name = req.params.name
	res.render('greetings', {name: name})
})

app.listen(PORT, function () {
	console.log(`Example app listening on port 3000!\nhttp://localhost:${PORT}/`)
})
