import {Collection, Db, MongoClient} from "mongodb";
import {Book} from "../books/types/types";
import {SETTINGS} from "../core/settings";

export let booksCollection: Collection<Book>;

export const runDb = async (mongoUrl: string) => {

    const client = new MongoClient(mongoUrl);
    const db: Db = client.db(SETTINGS.DB_NAME);
    booksCollection = db.collection('books');

    try {
         await client.connect();
         await db.command({ping: 1});
         console.log("✅ DB connected");
    } catch (e) {
        await client.close();
        console.log('❌ DB connection failed!');
    }

}




