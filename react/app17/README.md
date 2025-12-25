# Mongoose Checkpoint

This small project demonstrates connecting to MongoDB Atlas with Mongoose and performing basic CRUD operations using a `Person` model.

Files added:

- `db.js` - loads `.env` and connects to MongoDB using `MONGO_URI`.
- `personModel.js` - defines the `Person` schema and model.
- `operations.js` - implements the requested create/read/update/delete functions (with callbacks).
- `index.js` - demo runner. Run `node index.js demo` to exercise the functions.
- `.env.sample` - copy to `.env` and set `MONGO_URI`.

Setup

1. Copy `.env.sample` to `.env` and set your MongoDB Atlas URI. IMPORTANT: Put the URI in quotes and make sure there are no spaces around the = sign. Example:

```powershell
cp .env.sample .env
# then edit .env and replace the URI
```

Example `.env` content (must be quoted):

```text
MONGO_URI="mongodb+srv://username:password@cluster0.mongodb.net/myDB?retryWrites=true&w=majority"
```

2. Install dependencies

```powershell
npm install
```

3. Run the demo (after setting a valid `MONGO_URI` in `.env`)

```powershell
node index.js demo
```

Notes

- `operations.js` functions follow the Node callback style `(err, data)` as required.
- The `removeManyPeople` function uses `Model.remove()` because that was requested in the instructions; note that `remove()` is deprecated in newer Mongoose versions — `deleteMany()` is recommended for new code.
- All code includes comments explaining what each part does.

If you want, I can:

- Run `npm install` for you in PowerShell.
- Wire this into an Express app or add unit tests.
