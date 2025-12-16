const express = require('express');
const app = express();
const path = require('path');
const { calculateBMI, getBMICategory, getRecommendations } = require('./bmiUtils');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post("/calculate-bmi", (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);
    const fatDensity = parseFloat(req.body.fatDensity);
    const muscleIndex = parseFloat(req.body.muscleIndex);
    if (weight <= 0 || height <= 0 || fatDensity <= 0 || muscleIndex <= 0) {
        return res.send("All inputs must be positive numbers.");
    }
    const bmi = calculateBMI(weight, height);
    const category = getBMICategory(bmi);
    const advice = getRecommendations(category);
    const fatIndex = fatDensity * bmi;
    const muscleScore = muscleIndex * (weight / height);

const cssClass = category.toLowerCase().replace(" ", "");
res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Your BMI Results</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="result ${cssClass}">
        <h1>Your Results</h1>
        <p><strong>BMI:</strong> ${bmi.toFixed(2)} (${category})</p>
        <p><strong>Fat Index:</strong> ${fatIndex.toFixed(2)}</p>
        <p><strong>Muscle Score:</strong> ${muscleScore.toFixed(2)}</p>
        <h3>Recommendations:</h3>
        <ul>
            ${advice.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <a href="/">Go back</a>
    </div>
</body>
</html>
  `);
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});