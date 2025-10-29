import axios from 'axios';
import fs from 'fs';

const BASE_URL = 'https://webshop-2025-be-g1-blush.vercel.app/api/test/insertDocs';

export async function loadTestData(filePath) {
    try {
        console.log(`Loading test data from ${filePath}...`);
        const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        const res = await axios.post(BASE_URL, jsonData, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 15000
        });

        console.log(`Test data loaded successfully: ${res.status}`);
    } catch (err) {
        console.error(`Failed to load test data: ${err.message}`);
        throw err;
    }
}   