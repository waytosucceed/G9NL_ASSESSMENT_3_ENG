var questions = [];
var i = 0;
var count = 0;
var score = 0;
var Ansgiven = []; // Store answers given by the user
var previousQuestionIndex = null; // Track the previously displayed question
var topicName = ''; // Variable to store the topic name
const submitSound = document.getElementById("submit-sound");

const uniqueKey = "G9_ASSESSMENT3";


// Helper function to save data in local storage under the unique key
function saveToLocalStorage(key, value) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {};
  storageData[key] = value;
  localStorage.setItem(uniqueKey, JSON.stringify(storageData));
}

// Helper function to get data from local storage under the unique key
function getFromLocalStorage(key) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {};
  return storageData[key];
}



fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    // Get the selected topic from the URL
    const urlParams = new URLSearchParams(window.location.search);
    topicName = urlParams.get('topic'); // Store topic name for later use
    // if (topicName === 'Writing') {
    //   // Open Google Colab URL in a new tab
    //   window.open('https://docs.google.com/document/d/1oQGaOWYkz2T8MtsFNoyeiunqMjw03PHG7Mj5pxAfo1E/edit?usp=sharing', '_blank');
    // }
    // Find the questions for the selected topic
    const selectedTopic = data.topics.find(t => t.heading === topicName);

    if (selectedTopic) {
      questions = selectedTopic.questions; // Access the questions array for the selected topic
      count = questions.length;

      // Store total number of questions in localStorage
      saveToLocalStorage(topicName + '_totalQuestions', count);

      // Load the heading from the selected topic
      document.getElementById('heading').innerText = topicName || 'Default Heading'; // Set default heading if not provided
      loadButtons();
      loadQuestion(i);

      // Retrieve topics from localStorage using your helper function
      const storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {};  // Retrieve full storage data
      const topics = storageData['topics'] || []; // Get topics from storage data

      // Check if the selected topic is already stored to avoid duplicates
      if (!topics.find(t => t.heading === topicName)) {
        topics.push(selectedTopic); // Add the selected topic to the topics array
        storageData['topics'] = topics; // Update storageData with the new topics array
        localStorage.setItem(uniqueKey, JSON.stringify(storageData)); // Save updated storage back to localStorage
      }
    } else {
      document.getElementById('heading').innerText = 'Topic not found';
      document.getElementById('buttonContainer').innerHTML = 'No questions available for this topic.';
    }
  });


function loadButtons() {
  var buttonContainer = document.getElementById("buttonContainer");
  buttonContainer.innerHTML = ""; // Clear previous buttons
  for (var j = 0; j < questions.length; j++) {
    var btn = document.createElement("button");
    btn.className = "btn btn-default smallbtn";
    btn.innerHTML = "Q" + (j + 1);
    btn.setAttribute("onclick", "abc(" + (j + 1) + ")");

    // if (topicName === "Writing") {
    //   btn.onclick = function() {
    //     window.open('https://docs.google.com/document/d/1oQGaOWYkz2T8MtsFNoyeiunqMjw03PHG7Mj5pxAfo1E/edit?usp=sharing', '_blank');
    //   };
    // }
    
   // Check if the topic has been completed and disable the button if necessary
   if (getFromLocalStorage(topicName + '_completed')) {
    btn.classList.add("disabled-btn");
    btn.disabled = true;
    // console.log("Topic Completed Status:", getFromLocalStorage(topicName + '_completed'));

  }

buttonContainer.appendChild(btn);
  }
  // Highlight the button for the current question
  highlightButton(i);
  // Update button styles based on answered questions
  updateButtonStyles();

}
let currentSound = null; // Variable to keep track of the currently playing sound

function loadQuestion(index) {
  var randomQuestion = questions[index];
  console.log("random", randomQuestion);

  if (!randomQuestion) {
    console.error("No question found at index:", index);
    return;
  }

  // Set question text
  var questionElement = document.getElementById("question");
  questionElement.innerHTML = randomQuestion.question;

  // Check if there is a sound associated with the question
  if (randomQuestion.questionSound) {
    var soundButton = document.createElement("button");
    soundButton.className = "btn btn-sound";
    soundButton.innerText = "🔊 Play Sound";
    soundButton.onclick = function() {
      var sound = new Audio(randomQuestion.questionSound);
      sound.play();
    };
    questionElement.appendChild(soundButton);
  }

  var optionsElement = document.getElementById("options");
  optionsElement.innerHTML = ""; // Clear existing options

  // Check if this is a project question (no options array or empty options)
  if (!randomQuestion.options || randomQuestion.options.length === 0) {
    // This is likely a project question - show text area
    optionsElement.classList.remove("grid-layout", "text-only");
    
    // Add instructions for Writing topic
    if (topicName === 'Creative Writing') {

      document.getElementById("mainContainer").style.flexDirection = 'column';
      document.getElementById("picdiv").classList.add("picdiv");
    document.getElementById("picdiv").classList.remove("col-md-5");
    document.getElementById("picdiv").classList.remove("col-lg-5");
    document.getElementById("picdiv").classList.remove("col-sm-5");
    document.getElementById("picdiv").classList.remove("col-xs-5");
        document.getElementById("questiondiv").classList.remove("col-md-7");
    document.getElementById("questiondiv").classList.remove("col-lg-7");
    document.getElementById("questiondiv").classList.remove("col-sm-7");
    document.getElementById("questiondiv").classList.remove("col-xs-7");
    document.getElementById("questiondiv").classList.add("col-md-11");
    document.getElementById("questiondiv").classList.add("col-lg-11");
    document.getElementById("questiondiv").classList.add("col-sm-11");
    document.getElementById("questiondiv").classList.add("col-xs-11");
    document.getElementById("question_background").style.display="none";
    document.getElementById("question").style.position = 'static';
    document.getElementById("question").style.transform = 'none';
    document.getElementById("question").style.width = '100%';
    document.getElementById("question").style.fontWeight = '400';
    document.getElementById("question").style.backgroundColor = 'white';
    document.getElementById("question").style.padding = '2%';
    document.getElementById("question").style.textAlign = 'start';
    document.getElementById("question").style.fontFamily = 'Arial';


      var instructionsDiv = document.createElement("div");
      instructionsDiv.style.marginBottom = "20px";
      instructionsDiv.style.padding = "15px";
      instructionsDiv.style.border = "2px solid #ddd";
      instructionsDiv.style.borderRadius = "8px";
      instructionsDiv.style.backgroundColor = "#f9f9f9";
      instructionsDiv.style.fontFamily = "Arial, sans-serif";

      
      instructionsDiv.innerHTML = `
        <h4 style="margin-top: 0; color: #333; font-weight: bold;">Instructions:</h4>
        <ul style="margin: 10px 0; padding-left: 20px; line-height: 1.4; list-style-type:square; font-size:1.6rem">
          <li>Click on the link given at the bottom</li>
          <liOn the  left-hand side at the top, you will find "Untitled Document"</li>
          <li>Click that and name your document as "Your Name_Class number" example "Jaspal_C91"</li>
          <li>Now complete your writing</li>
          <li>Once done save it in your English folder on the drive </li>
          <li>Or click on "Share" on the top right hand corner and share it with <a href="mailto:customercare@waytosucceedclasses.com">customercare@waytosucceedclasses.com</a></li>
          <li>Click here to start 👉 <a href='https://docs.google.com/document/d/1xXtw4jWmw7VG2edE-9RexxBrzhcpR66C8ogoiIgvafk/edit?usp=sharing' target='_blank' class='button btn btn-primary'><u>Let's Start</u></a></li>
        </ul>
      `;
      
      optionsElement.appendChild(instructionsDiv);
    }

    if (topicName === 'Article Writing') {

      document.getElementById("mainContainer").style.flexDirection = 'column';
      document.getElementById("picdiv").classList.add("picdiv");
    document.getElementById("picdiv").classList.remove("col-md-5");
    document.getElementById("picdiv").classList.remove("col-lg-5");
    document.getElementById("picdiv").classList.remove("col-sm-5");
    document.getElementById("picdiv").classList.remove("col-xs-5");
        document.getElementById("questiondiv").classList.remove("col-md-7");
    document.getElementById("questiondiv").classList.remove("col-lg-7");
    document.getElementById("questiondiv").classList.remove("col-sm-7");
    document.getElementById("questiondiv").classList.remove("col-xs-7");
    document.getElementById("questiondiv").classList.add("col-md-11");
    document.getElementById("questiondiv").classList.add("col-lg-11");
    document.getElementById("questiondiv").classList.add("col-sm-11");
    document.getElementById("questiondiv").classList.add("col-xs-11");
    document.getElementById("question_background").style.display="none";
    document.getElementById("question").style.position = 'static';
    document.getElementById("question").style.transform = 'none';
    document.getElementById("question").style.width = '100%';
    document.getElementById("question").style.fontWeight = '400';
    document.getElementById("question").style.backgroundColor = 'white';
    document.getElementById("question").style.padding = '2%';
    document.getElementById("question").style.textAlign = 'start';
    document.getElementById("question").style.fontFamily = 'Arial';


      var instructionsDiv = document.createElement("div");
      instructionsDiv.style.marginBottom = "20px";
      instructionsDiv.style.padding = "15px";
      instructionsDiv.style.border = "2px solid #ddd";
      instructionsDiv.style.borderRadius = "8px";
      instructionsDiv.style.backgroundColor = "#f9f9f9";
      instructionsDiv.style.fontFamily = "Arial, sans-serif";

      
      instructionsDiv.innerHTML = `
        <h4 style="margin-top: 0; color: #333; font-weight: bold;">Instructions:</h4>
        <ul style="margin: 10px 0; padding-left: 20px; line-height: 1.4; list-style-type:square; font-size:1.6rem">
          <li>Click on the link given at the bottom</li>
          <liOn the  left-hand side at the top, you will find "Untitled Document"</li>
          <li>Click that and name your document as "Your Name_Class number" example "Jaspal_C91"</li>
          <li>Now complete your writing</li>
          <li>Once done save it in your English folder on the drive </li>
          <li>Or click on "Share" on the top right hand corner and share it with <a href="mailto:customercare@waytosucceedclasses.com">customercare@waytosucceedclasses.com</a></li>
          <li>Click here to start 👉 <a href='https://docs.google.com/document/d/1pwbL7mrCihMY_Lg9xh6Sssz5nojYFutgyBWzcPtkPFQ/edit?usp=sharing' target='_blank' class='button btn btn-primary'><u>Let's Start</u></a></li>
        </ul>
      `;
      
      optionsElement.appendChild(instructionsDiv);
    }
    
    var textArea = document.createElement("textarea");
    textArea.id = "answerTextArea";
    textArea.rows = 4;
    textArea.cols = 50;
    textArea.placeholder = "Link paste here...";
    textArea.style.width = "100%";
    textArea.style.padding = "10px";
    textArea.style.border = "2px solid #ccc";
    textArea.style.borderRadius = "8px";
    
    // Load the previously entered answer if available
    if (Ansgiven[index]) {
      textArea.value = Ansgiven[index];
    }
    
    // Add event listener to handle text area changes
    textArea.addEventListener('input', function() {
      handleAnswerChange();
    });
    
    optionsElement.appendChild(textArea);
  } else {
    // Handle regular multiple choice questions with options
    
    // Check if any option has an image
    var hasImageOptions = randomQuestion.options.some(option => option.image);
    var hasTextOnlyOptions = randomQuestion.options.every(option => !option.image);

    // Apply layout based on content
    if (hasImageOptions) {
      optionsElement.classList.add("grid-layout");
      optionsElement.classList.remove("text-only");
    } else if (hasTextOnlyOptions) {
      optionsElement.classList.add("text-only");
      optionsElement.classList.remove("grid-layout");
    }

    var selectedLi = null;

    // Iterate through the options and display them
    randomQuestion.options.forEach(function(option, idx) {
      var li = document.createElement("li");
      li.classList.add("option-container");
      li.setAttribute("onclick", "optionContainer()");
      li.onclick = function() {
        // If there is already a selected li, remove its style
        if (selectedLi) {
          selectedLi.style.border = "";
          selectedLi.style.background = "none";
        }

        // Add the border to the clicked li
        li.style.border = "3px solid";
        li.style.borderRadius = "8px";
        li.style.background = "#E2BFD9";

        // Update the selectedLi variable to the currently clicked li
        selectedLi = li;
      };

      // Create the radio button for the option
      var radioButton = document.createElement("input");
      radioButton.type = "radio";
      radioButton.name = "answer";
      radioButton.value = idx;
      radioButton.style.display = "none"; // Hide the radio button

      if (option.image) {
        // Handle image options
        var optionWithImage = document.getElementById("options");
        optionWithImage.style.display = "grid";
        optionWithImage.style.gridTemplateColumns = "repeat(2,1fr)";
        optionWithImage.style.gap = "1rem";
        
        var optionImage = document.createElement("img");
        optionImage.src = option.image;
        optionImage.alt = "Option Image";
        optionImage.style.height = "150px";
        optionImage.style.cursor = "pointer";
        optionImage.style.borderRadius = "12px";
        
        optionImage.onclick = function() {
          radioButton.checked = true;
          handleAnswerChange();
        };

        optionImage.onmouseover = function() {
          if (option.sound) {
            playOptionSound(option.sound);
          }
        };

        optionImage.onmouseout = function() {
          optionImage.style.border = "none";
        };

        li.appendChild(optionImage);
      } else if (option.text) {
        // Handle text options
        var optionWithText = document.getElementById("options");
        optionWithText.style.display = "flex";
        optionWithText.style.flexDirection = "column";

        var optionTextButton = document.createElement("button");
        optionTextButton.className = "btnOption btn btn-option";
        optionTextButton.innerHTML = option.text;
        optionTextButton.onclick = function() {
          radioButton.checked = true;
          handleAnswerChange();
        };

        li.appendChild(optionTextButton);
      }

      // Append the radio button and list item to the options container
      li.appendChild(radioButton);
      optionsElement.appendChild(li);
    });

    // Restore previously selected answer for multiple choice
    var previouslySelected = Ansgiven[index];
    if (previouslySelected !== null && previouslySelected !== undefined) {
      var previouslySelectedElement = optionsElement.querySelector('input[name="answer"][value="' + previouslySelected + '"]');
      if (previouslySelectedElement) {
        previouslySelectedElement.checked = true;
        
        var previouslySelectedLi = previouslySelectedElement.closest('li');
        if (previouslySelectedLi) {
          previouslySelectedLi.style.border = "3px solid";
          previouslySelectedLi.style.borderRadius = "8px";
          previouslySelectedLi.style.background = "#E2BFD9";
        }
      }
    }
  }

  // Update button visibility based on whether an answer is selected
  updateButtonVisibility();
  // Highlight the button for the current question
  highlightButton(index);
  // Update button styles
  updateButtonStyles();
  // Update the Next button or Submit Answers button
  updateButtonText();

  // Handle story modal if present
  if (randomQuestion.story) {
    const readButton = document.getElementById("readButton");
    const storyContent = randomQuestion.story;
    readButton.innerText = randomQuestion.button_text;
    document.getElementById("modalTitle").innerText = randomQuestion.title;
    readButton.style.display = "block";
    
    readButton.addEventListener("click", function() {
      document.getElementById("modalContent").innerHTML = storyContent;
      $('#storyModal').modal('show');
    });
  }
}

function playOptionSound(option) {
  var sound = new Audio(option);
  sound.play();
}


function playSound(soundFile) {
  var audio = new Audio(soundFile);
  audio.play();
}




// Save the answer for the current question
// Save the answer for the current question
function saveCurrentAnswer() {
  var selectedAnswer = document.querySelector('input[name="answer"]:checked');
  var textAreaAnswer = document.getElementById("answerTextArea");

  if (selectedAnswer) {
    // Multiple choice answer
    Ansgiven[i] = parseInt(selectedAnswer.value); // Store answer as an index
  } else if (textAreaAnswer && textAreaAnswer.value.trim() !== "") {
    // Text area answer (for project questions)
    Ansgiven[i] = textAreaAnswer.value.trim();
  } else {
    Ansgiven[i] = null; // Mark as not answered
  }
  
  saveToLocalStorage('Ansgiven', Ansgiven); // Save the updated answers array to local storage
}


function handleAnswerChange() {
  // Show the Submit Answer button and hide the Next button when an answer is selected
  document.getElementById("subbtn").style.display = "inline-block";
  document.getElementById("nextbtn").style.display = "none";
}

function newques() {
  // Save the answer for the current question
  isSubmitted = false; // Reset when loading new question
  updateButtonVisibility();
  saveCurrentAnswer();

  if (i === count - 1) {
    // Display results
    displayResults();
    // Hide buttonContainer
    document.getElementById("buttonContainer").style.display = "none";
    document.getElementById("questiondiv").style.padding = "3rem";

    document.getElementById("questiondiv").style.backgroundColor = "#8FD8D2";
  
  } else {
    // Move to the next question
    i++;
    loadQuestion(i);
    document.getElementById("result").innerHTML = "";
    document.getElementById("subbtn").style.display = "inline-block";
    document.getElementById("nextbtn").style.display = "none";
    
    // Update button visibility and styles
    
    updateButtonStyles();
  }
}


// Updated displayResults function
function displayResults() {

  if (currentSound) {
    currentSound.pause(); // Pause the current sound
    currentSound.currentTime = 0; // Reset the current time
  }

  // Create a new Audio object and play the sound
  const sound = new Audio('./assests/sounds/displayResults.mp3');
  currentSound = sound; // Update the current sound variable
  sound.play()
      .then(() => {
          console.log('Sound played successfully');
      })
      .catch((error) => {
          console.error('Error playing sound:', error);
      });

  // Skip score calculation for Writing activities (both Formal Letter Writing and Article Writing)
  if (topicName === 'Creative Writing' || topicName === 'Article Writing') {
    score = 0; // Set score to 0 for Writing activities
    console.log("Writing activity - score calculation skipped");
  } else {
    // Calculate the score based on saved answers for other activities
    score = Ansgiven.reduce((total, answer, index) => {
      if (questions[index].options) {
        // Multiple-choice question
        return answer === questions[index].answer ? total + 1 : total;
      } else {
        // Open-ended question
        document.getElementById("picdiv").style.display = "none";
        document.getElementById("questiondiv").style.width = "100%";
        return answer === questions[index].answer ? total + 1 : total;
      }
    }, 0);
  }
  
  console.log("score", score);

  // Hide certain elements
  document.getElementById("question_background").style.display = "none";
  document.getElementById("question").style.display = "none";
  document.getElementById("nextbtn").style.display = "none";
  document.getElementById("result").style.display = "none";
  document.getElementById("options").style.display = "none";
  document.getElementById("head").innerHTML = "Check Your Answers";

  // Handle display based on topic type
  if (topicName === 'Creative Writing' || topicName === 'Article Writing') {
    // Special handling for Writing activities - no score display
    var progressBarColor = "#B5E7A0";
    var feedbackMessage = "Thank you for your writing submission!";
    
    document.getElementById("picdiv").style.backgroundColor = "#B7A0D0";
    document.getElementById("picdiv").style.fontSize = "1.8rem";
    document.getElementById("picdiv").style.textAlign = "center";
    document.getElementById("picdiv").style.color = "#333";

    // UPDATED: Changed to show "Analyzed by teacher" instead of score
    var Dis = "<br><br><br><br><br>Thank you for participating in the Writing activity.<br><br>";
    var scoreText = "<strong style='font-size: 2rem; color: #333;'>Score: Analyzed by teacher</strong><br><br>";
    var home = "<a href='index.html'><b class='btn btn-success next-btn-progress'>Next</b></a><br>";
    var content = Dis + scoreText + feedbackMessage + "<br><br>" + home;
    
    // Store special marker in localStorage to indicate writing activity
    saveToLocalStorage(topicName + '_score', 'analyzed_by_teacher');
    saveToLocalStorage(topicName + '_completed', 'true');
    saveToLocalStorage(topicName + '_results_content', content);
    
    document.getElementById("picdiv").innerHTML = content;
  } else {
    // Regular score-based display for other activities
    var percentage = (score / count) * 100;
    var progressBarColor = "";
    var feedbackMessage = "";
    console.log("percentage", percentage);
    
    if (percentage <= 40) {
      progressBarColor = "#F28D8D"; /* Dark Pastel Red */
      feedbackMessage = "You may need more practice.";
    } else if (percentage > 40 && percentage <= 70) {
      progressBarColor = "#6C8EBF"; /* Dark Pastel Blue */
      feedbackMessage = "Well done!";
    } else if (percentage > 70) {
      progressBarColor = "#B5E7A0"; /* Dark Pastel Green */
      feedbackMessage = "Excellent job!";
    }
    
    document.getElementById("picdiv").style.backgroundColor = "#B7A0D0";
    document.getElementById("picdiv").style.fontSize = "1.8rem";
    document.getElementById("picdiv").style.textAlign = "center";
    document.getElementById("picdiv").style.color = "#333";

    var Dis = "<br><br><br><br><br>Thank you for participating.<br><br>Score: " + score + "/" + count + "<br><br>";
    var home = "<a href='index.html'><b class='btn btn-success next-btn-progress'>Next</b></a><br>";
    var content = Dis + feedbackMessage + "<br><div class='progress'> <div class='progress-bar' role='progressbar' aria-valuenow='" + percentage + "' aria-valuemin='0' aria-valuemax='100' style='width:" + percentage + "%;background-color:" + progressBarColor + ";'> </div></div>" + home;

    // Save score and completion status to local storage
    saveToLocalStorage(topicName + '_score', score);
    saveToLocalStorage(topicName + '_completed', 'true');
    saveToLocalStorage(topicName + '_results_content', content);
    
    document.getElementById("picdiv").innerHTML = content;
  }

  // Prepare question and answer details
  var questionContent = "";
  document.getElementById("questiondiv").style.textAlign = "left";
  document.getElementById("questiondiv").style.color = "black";
  document.getElementById("questiondiv").style.fontSize = "18px";
  document.getElementById("questiondiv").innerHTML = ""; // Clear previous content

  for (var j = 0; j < questions.length; j++) {
    var ques = questions[j].question;
    var givenAnswer = Ansgiven[j];
    console.log("givenAnswer", givenAnswer);

    if (topicName === "Creative Writing" || topicName === "Article Writing") {
      // Specific handling for "Writing" topics
      givenAnswer = givenAnswer !== null ? givenAnswer : "Not Answered";
      questionContent += `<b>Writing Submission ${j + 1}:</b><br>${ques}<br><br><b>Your Response:</b><br>${givenAnswer}<br><br>`;
    } else {
      // Regular handling for other topics
      var correctAnswer = questions[j].options ? 
        (questions[j].options[questions[j].answer].image ? 
          "<img src='" + questions[j].options[questions[j].answer].image + "' alt='Correct Answer Image' style='width:100px;height:auto;'/>" : 
          questions[j].options[questions[j].answer].text) : 
        questions[j].answer;

      if (questions[j].options) {
        // Multiple-choice question
        givenAnswer = Ansgiven[j] !== undefined && Ansgiven[j] !== null ? 
          (questions[j].options[Ansgiven[j]].image ? 
            "<img src='" + questions[j].options[Ansgiven[j]].image + "' alt='Given Answer Image' style='width:100px;height:auto;'/>" : 
            questions[j].options[Ansgiven[j]].text) : 
          "Not Answered";

        var passage = questions[j].passage ? "<br><b>Passage:</b> " + questions[j].passage + "<br>" : "";
        
        var givenAnswerStyle;
        if (givenAnswer === "Not Answered") {
          givenAnswerStyle = "color: red;";
        } else if (givenAnswer === correctAnswer) {
          givenAnswerStyle = "color: green;";
        } else {
          givenAnswerStyle = "color: red;";
        }
        
        var num = j + 1;
        questionContent += "Q." + num + " " + ques + passage + "<br>" + 
        "Correct Answer: " + correctAnswer + "<br>" + 
        `<span style="${givenAnswerStyle}">Answer Given: ${givenAnswer}</span><br><br>`;
      } else {
        // Open-ended question
        givenAnswer = givenAnswer !== null ? givenAnswer : "Not Answered";
        correctAnswer = questions[j].answer;
        var num = j + 1;
        var givenAnswerStyle = (givenAnswer === "Not Answered" || givenAnswer !== correctAnswer) ? "color: red;" : "";

        questionContent += "Q." + num + " " + ques + "<br><br>" + 
          `<span style="${givenAnswerStyle}">Answer Given: ${givenAnswer}</span><br><br>`;
      }
    }
  }

  // Store the question content in local storage
  saveToLocalStorage(topicName + '_question_content', questionContent);

  // Only show question content for non-Writing activities
  if (topicName !== 'Creative Writing' && topicName !== 'Article Writing') {
    var home = "<a href='index.html'><b class='btn btn-success next-btn-progress'>Next</b></a><br>";
    document.getElementById("questiondiv").innerHTML = questionContent + home;
  } else {
    document.getElementById("questiondiv").innerHTML = questionContent;
  }
}

// Updated JavaScript section for results.html (replace the entire score calculation section)

// Filter out both writing topics from score calculations
const filteredTopics = topics.filter(topic => 
  topic.heading !== "Creative Writing" && topic.heading !== "Article Writing"
);

// Fetch scores and total marks using the unique key - only for filtered topics
const scores = filteredTopics.map(
  (topic) => parseInt(data2[`${topic.heading}_score`]) || 0
);
const totalMarks = filteredTopics.map(
  (topic) => parseInt(data2[`${topic.heading}_totalQuestions`]) || 0
);

// Calculate percentage scores
const percentageScores = scores.map((score, index) => {
  const total = totalMarks[index];
  return total > 0 ? (score / total) * 100 : 0;
});

// Create and append list items for each topic (only filtered topics)
filteredTopics.forEach((topic, index) => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${topic.heading}:</strong> 
    <span>${scores[index]} / ${totalMarks[index]} 
    (${percentageScores[index].toFixed(2)}%)</span>`;
  marksList.appendChild(li);
});

// Calculate totals only from filtered topics
const totalScore = scores.reduce((acc, score) => acc + score, 0);
const totalMaxMarks = totalMarks.reduce((acc, mark) => acc + mark, 0);
const overallPercentage = totalMaxMarks > 0 ? (totalScore / totalMaxMarks) * 100 : 0;

// Helper function to format answers
function formatAnswer(answer) {
  // if (answer.includes('.mp3')) {
  //     // Extract file name without extension
  //     return answer.split('/').pop().split('.').shift();
  // } else {
  //     return answer;
  // }
}



function checkAnswer() {
  submitSound.play();

  saveCurrentAnswer();
  document.getElementById("subbtn").style.display = "none";
  document.getElementById("nextbtn").style.display = "inline-block";
}

function abc(x) {
  // Save the current answer before changing questions
  saveCurrentAnswer();
  i = x - 1;
  loadQuestion(i);
  document.getElementById("result").innerHTML = "";
  document.getElementById("subbtn").style.display = "inline-block";
  document.getElementById("nextbtn").style.display = "none";

  // Update button styles and visibility
  highlightButton(i);
  updateButtonStyles();
}
var isSubmitted = false;

function updateButtonVisibility() {
  var selectedAnswer = document.querySelector('input[name="answer"]:checked');
  var textAreaAnswer = document.getElementById("answerTextArea");
  var submitButton = document.getElementById("subbtn");
  var nextButton = document.getElementById("nextbtn");

  // Check if any answer is provided (either radio button or text area)
  var hasAnswer = selectedAnswer || (textAreaAnswer && textAreaAnswer.value.trim() !== "");

  if (!isSubmitted) {
    // Show Submit button when question loads
    submitButton.style.display = "inline-block";
    nextButton.style.display = "none";
  } else {
    // After submission, hide Submit and show Next button
    submitButton.style.display = "none";
    nextButton.style.display = "inline-block";
  }
}

function submitAnswer() {
  isSubmitted = true; // Mark as submitted
  updateButtonVisibility(); // Update buttons
}

function highlightButton(index) {
  var buttonContainer = document.getElementById("buttonContainer");
  var buttons = buttonContainer.getElementsByTagName("button");

  // Remove highlight from all buttons
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("highlighted-btn");
  }

  // Add highlight to the current button
  if (index >= 0 && index < buttons.length) {
    buttons[index].classList.add("highlighted-btn");
  }
}

function updateButtonStyles() {
  var buttonContainer = document.getElementById("buttonContainer");
  var buttons = buttonContainer.getElementsByTagName("button");

  // Remove "answered-btn" class from all buttons
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("answered-btn");
  }


  Ansgiven.forEach((answer, index) => {
    if (answer !== null) { // Ensure the answer is not null
      if (index >= 0 && index < buttons.length) {
        buttons[index].classList.add("answered-btn");
      }
    }
  });
}

function updateButtonText() {
  var nextButton = document.getElementById("nextbtn");
  if (i === count - 1) {
    nextButton.innerHTML = "FINISH TEST";
    nextButton.onclick = function() {
      newques(); // Calls newques which will hide buttonContainer
    };
  } else {
    nextButton.innerHTML = "Next";
   
  }
}