
function calculateBMI(weight, height) {
    return weight / (height * height);
}

function getBMICategory(bmi) {
    if (bmi < 18.5) return "Underweight";
    else if (bmi < 24.9) return "Normal";
    else if (bmi < 29.9) return "Overweight";
    else return "Obese";
}

function getRecommendations(category) {
    const map = {
        Underweight: ["Eat more protein", "Increase calories"],
        Normal: ["Keep your routine", "Stay active"],
        Overweight: ["Reduce sugar", "Increase cardio"],
        Obese: ["Consult a doctor", "Start low-impact training"]
    };
    return map[category];
}

module.exports = { calculateBMI, getBMICategory, getRecommendations };
