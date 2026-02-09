const Koa = require('koa');
const Router = require('koa-router');
const cors = require('@koa/cors');
const bodyParser = require('koa-bodyparser');

const app = new Koa();
const router = new Router();

app.use(cors());
app.use(bodyParser());

// Middleware для задержки (эмуляция медленного интернета)
app.use(async (ctx, next) => {
    await new Promise(resolve => setTimeout(resolve, 3000)); // 3 секунды
    await next();
});

router.get('/news', async (ctx) => {
    ctx.body = {
        status: "ok",
        data: [
            {
                id: 1,
                title: "Film about Batman",
                image: "https://via.placeholder.com/100",
                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            },
            {
                id: 2,
                title: "New Marvel Movie",
                image: "https://via.placeholder.com/100",
                description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            },
            {
                id: 3,
                title: "Series Premiere",
                image: "https://via.placeholder.com/100",
                description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco."
            }
        ]
    };
});

app.use(router.routes()).use(router.allowedMethods());

const port = process.env.PORT || 7070;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});