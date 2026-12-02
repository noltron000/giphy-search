import {engine as exphbs} from 'express-handlebars'
import express from 'express'
import {fileURLToPath} from 'node:url'
import giphyApi from 'giphy-api'

// Configuration
if (!process.env.GIPHY_API_KEY) {
	throw new Error('Set GIPHY_API_KEY in .env or the server environment')
}

const PORT = process.env.PORT ?? 3000
const giphy = giphyApi({apiKey: process.env.GIPHY_API_KEY, https: true})

const viewsPath = fileURLToPath(new URL('./views', import.meta.url))
const publicPath = fileURLToPath(new URL('./public', import.meta.url))

// Router setup
const router = express.Router()
router.use((req, res, next) => {
	res.locals.basePath = req.baseUrl
	next()
})
router.use(express.static(publicPath))

// Main route
router.get('/', (req, res) => {
	let queryString = 'funny cat'
	if (req.query.term != '' && req.query.term != null) {
		queryString = req.query.term.toString()
	}
	giphy.search(queryString, (err, response) => {
		res.render('home', {gifs: response.data})
	})
})

// These routes were made to verify development progress!
router.get('/hello-world', (req, res) => {
	res.send('Hello World!')
})

router.get('/hello-gif', (req, res) => {
	const gifUrl = 'https://media2.giphy.com/media/l41YlHs99JsSptZf2/giphy.gif'
	res.render('hello-gif', {gifUrl})
})

router.get('/greetings/:name', (req, res) => {
	const name = req.params.name
	res.render('greetings', {name})
})

// Express setup
const app = express()
app.engine('hbs', exphbs({defaultLayout: 'main', extname: '.hbs'}))
app.set('view engine', 'hbs')
app.set('views', viewsPath)
app.use('/', router)
app.use('/giphy-search-engine', router)

// Start server
app.listen(PORT, () => {
	console.log(`Example app listening on port ${PORT}!\nhttp://localhost:${PORT}/`)
})
