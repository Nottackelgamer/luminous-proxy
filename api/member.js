const axios = require('axios');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://nottackelgamer.github.io');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  const username = req.query.discordUsername;
  if (!username) return res.status(400).send('Missing username');

  const SHEET_ID = '1wLbq1RMEbU-pVOz-MVLN_JGRuJcPZotNK6Dtp4_Vlz8';
  const RANGE = 'Sheet1!A1:Z';
  const API_KEY = 'AIzaSyDIg-I7jcAucRcI_BRC6okfLqjVzgf1wuk';

  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
    const response = await axios.get(url);
    const rows = response.data.values || [];
    const headers = rows[0];
    const match = rows.slice(1).find(row => row.includes(username));

    if (match) {
      const result = match.map((val, i) => ({
        [headers[i] || `Column ${i + 1}`]: val
      }));
      res.status(200).json({ found: true, data: result });
    } else {
      res.status(200).json({ found: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching data');
  }
};
