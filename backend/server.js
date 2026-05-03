const express = require('express');
const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const EXCEL_FILE = path.join(__dirname, 'submissions.xlsx');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.post('/api/submit-form', (req, res) => {
    const { name, email, phone, city, pincode, plan } = req.body;
    
    if (!name || !email || !phone) {
        return res.status(400).json({ error: 'Name, email, and phone are required.' });
    }

    const newSubmission = {
        Date: new Date().toLocaleString(),
        Name: name,
        Email: email,
        Phone: phone,
        City: city || 'Not Specified',
        Pincode: pincode || 'Not Specified',
        Plan: plan || 'Not Specified'
    };

    try {
        let workbook;
        let worksheet;

        if (fs.existsSync(EXCEL_FILE)) {
            workbook = xlsx.readFile(EXCEL_FILE);
            worksheet = workbook.Sheets[workbook.SheetNames[0]];
            const data = xlsx.utils.sheet_to_json(worksheet);
            data.push(newSubmission);
            worksheet = xlsx.utils.json_to_sheet(data);
            workbook.Sheets[workbook.SheetNames[0]] = worksheet;
        } else {
            workbook = xlsx.utils.book_new();
            worksheet = xlsx.utils.json_to_sheet([newSubmission]);
            xlsx.utils.book_append_sheet(workbook, worksheet, 'Submissions');
        }

        xlsx.writeFile(workbook, EXCEL_FILE);
        res.json({ success: true, message: 'Form submitted successfully! Your details have been saved.' });
    } catch (error) {
        console.error('Error saving to Excel:', error);
        res.status(500).json({ error: 'Internal server error while saving data.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
