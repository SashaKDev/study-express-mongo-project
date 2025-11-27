import express, { Express } from 'express';
import {SETTINGS} from "./core/settings";
import {setupApp} from "./setupApp";
import {runDb} from "./db/mongoDb";

const app: Express = express();
setupApp(app);

const PORT = SETTINGS.PORT || 3000;

const startApp = async () => {

    await runDb(SETTINGS.MONGO_URL)

    app.listen(PORT, () => {
        console.log(`✅ Server started on port ${PORT}`);
    });

    return app;
};

startApp();
