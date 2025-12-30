const express = require("express");
const path = require("path");
const fs = require("fs");
const csvWriter = require("csv-writer").createObjectCsvWriter;
const bodyParser = require("body-parser");

const app = express();

// ✅ Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // serve static files like register.html

// ✅ Route: Home page (renders register.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "register.html"));
});

// ✅ Route: Form submission
app.post("/submit", (req, res) => {
  try {
    const { name, dob, gender, address, contact } = req.body;

    const folderPath = "C:/Users/AassaanEducare/Desktop/M School";
    const filePath = path.join(folderPath, "data.csv");

    // Make sure folder exists
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    const newData = [
      {
        Name: name,
        DOB: dob,
        Gender: gender,
        Address: address,
        "Contact No": contact,
      },
    ];

    // ✅ If file doesn't exist, create with headers
    if (!fs.existsSync(filePath)) {
      const writer = csvWriter({
        path: filePath,
        header: [
          { id: "Name", title: "Name" },
          { id: "DOB", title: "DOB" },
          { id: "Gender", title: "Gender" },
          { id: "Address", title: "Address" },
          { id: "Contact No", title: "Contact No" },
        ],
        append: false,
      });
      writer.writeRecords(newData).then(() => {
        res.send(`<h3>Registration successful! ✅<br><a href='/'>Go back</a></h3>`);
      });
    } else {
      // ✅ Append to existing CSV
      const writer = csvWriter({
        path: filePath,
        header: [
          { id: "Name", title: "Name" },
          { id: "DOB", title: "DOB" },
          { id: "Gender", title: "Gender" },
          { id: "Address", title: "Address" },
          { id: "Contact No", title: "Contact No" },
        ],
        append: true,
      });
      writer.writeRecords(newData).then(() => {
        res.send(`<h3>Registration successful! ✅<br><a href='/'>Go back</a></h3>`);
      });
    }
  } catch (err) {
    res.send(`<h3>Error occurred: ${err.message}</h3>`);
  }
});

// ✅ Run the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
