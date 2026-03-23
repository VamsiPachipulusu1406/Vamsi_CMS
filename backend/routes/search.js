import express from 'express';
import { saveSearch, getSearches } from '../controllers/searchController.js';

const router5 = express.Router();

router5.post('/save', saveSearch);
router5.get('/get/:userId', getSearches);

export default router5;