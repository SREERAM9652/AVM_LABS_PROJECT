const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const EXCEL_FILE = path.join(__dirname, 'submissions.xlsx');

const sampleData = [
    { Date: new Date().toLocaleString(), Name: "John Doe", Email: "john@example.com", Phone: "1234567890", City: "Mumbai", Pincode: "400001", Plan: "Solo Smile Plan" },
    { Date: new Date().toLocaleString(), Name: "Jane Smith", Email: "jane@example.com", Phone: "0987654321", City: "Delhi", Pincode: "110001", Plan: "Family Dental Plan" },
    { Date: new Date().toLocaleString(), Name: "Alice Johnson", Email: "alice@example.com", Phone: "5551234567", City: "Bangalore", Pincode: "560001", Plan: "Dental Implant Plus Plan" }
];

const workbook = xlsx.utils.book_new();
const worksheet = xlsx.utils.json_to_sheet(sampleData);
xlsx.utils.book_append_sheet(workbook, worksheet, 'Submissions');
xlsx.writeFile(workbook, EXCEL_FILE);

console.log('Sample Excel file generated successfully at: ' + EXCEL_FILE);
