import Search from '../models/Search.js';

export const saveSearch = async (req, res) => {
  const { userId, query } = req.body;
  try {
    console.log("i have been called")
    console.log(req.body)
    const search = new Search({ userId, query });
    await search.save();
    res.status(200).json({ message: 'Search saved successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save search' });
  }
};

export const getSearches = async (req, res) => {
  const { userId } = req.params;
  try {
    const searches = await Search.find({ userId });
    res.status(200).json(searches);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve searches' });
  }
};