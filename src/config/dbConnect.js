import mongoose from "mongoose";

async function connectDB() {
	const connectionString = process.env.DB_CONNECTION_STRING;

	if (!connectionString) {
		throw new Error("DB_CONNECTION_STRING nao foi definida no ambiente.");
	}

	await mongoose.connect(connectionString);
	return mongoose.connection;
}

export default connectDB;