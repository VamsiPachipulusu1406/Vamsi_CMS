import mongoose from 'mongoose';

const searchSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  query: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Search', searchSchema);