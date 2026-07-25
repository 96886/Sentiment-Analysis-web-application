function analyzeSentiment() {

    let text = document.getElementById("textInput").value
        .toLowerCase()
        .replace(/[^\w\s]/g, "");

    let result = document.getElementById("result");

    let positiveWords = [
        "good", "great", "excellent", "awesome", "happy",
        "love", "amazing", "fantastic", "nice",
        "wonderful", "best", "enjoy", "success",
        "positive", "beautiful", "smile"
    ];

    let negativeWords = [
        "bad", "worst", "terrible", "hate", "sad",
        "angry", "awful", "poor", "negative",
        "pain", "problem", "boring", "ugly",
        "fail", "disappointed"
    ];

    let positiveScore = 0;
    let negativeScore = 0;

    let words = text.split(" ");

    words.forEach(word => {
        if (positiveWords.includes(word)) {
            positiveScore++;
        }

        if (negativeWords.includes(word)) {
            negativeScore++;
        }
    });

    if (positiveScore > negativeScore) {
        result.innerHTML = "😊 Positive Sentiment";
        result.style.color = "green";
    } else if (negativeScore > positiveScore) {
        result.innerHTML = "😞 Negative Sentiment";
        result.style.color = "red";
    } else {
        result.innerHTML = "😐 Neutral Sentiment";
        result.style.color = "orange";
    }
}