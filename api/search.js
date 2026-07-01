const axios = require('axios');

module.exports = async (req, res) => {
    // CORS Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { server, query } = req.query;

    if (!query) {
        return res.status(400).json({ status: "failed", error: "Query parameter is required" });
    }

    try {
        // آپ کی اصل ڈینو اے پی آئی کا لنک یہاں محفوظ ہے، فرنٹ اینڈ پر یہ کسی کو نہیں دکھے گا
        const denoApiUrl = `https://simapi-98.mrramzan301.deno.net/?server=${server || 1}&query=${query}`;
        
        // ڈینو سے ڈیٹا فیچ کریں (ٹائم آؤٹ 30 سیکنڈ رکھا ہے)
        const response = await axios.get(denoApiUrl, { timeout: 30000 });
        
        return res.status(200).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(504).json({ 
            status: "failed", 
            error: "بیک اینڈ سرور سے رابطہ نہیں ہو سکا یا ٹائم آؤٹ ہو گیا ہے۔" 
        });
    }
};
