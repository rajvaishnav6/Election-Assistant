const electionTimelineData = [
    {
        id: 'registration',
        date: 'Months Before Election',
        title: 'Voter Registration',
        icon: '📝',
        content: `Before you can vote, you must be registered. Deadlines vary by state (usually 15-30 days before the election). Requirements typically include being a U.S. citizen, meeting your state's residency requirements, and being 18 years old on or before Election Day.`
    },
    {
        id: 'primaries',
        date: 'January - June',
        title: 'Primaries and Caucuses',
        icon: '🗳️',
        content: `State-level elections to choose which candidates will be nominated to represent political parties in the general election. In primaries, people vote by secret ballot. In caucuses, people gather in local meetings to discuss and vote on candidates.`
    },
    {
        id: 'conventions',
        date: 'July - August',
        title: 'National Conventions',
        icon: '🎉',
        content: `Each party holds a national convention to officially nominate their candidate for President and Vice President (the "ticket"). The party also adopts a platform, which is a statement of its principles and goals.`
    },
    {
        id: 'campaign',
        date: 'September - October',
        title: 'General Election Campaigning',
        icon: '🎤',
        content: `Candidates travel the country, hold rallies, and participate in debates. This is when candidates make their final pitch to the American public on why they should be elected.`
    },
    {
        id: 'election-day',
        date: 'First Tuesday in November',
        title: 'Election Day',
        icon: '🇺🇸',
        content: `Registered voters across the country go to the polls (or mail in ballots) to vote. Although you see the names of the presidential candidates on the ballot, you're actually voting for a slate of electors pledged to those candidates.`
    },
    {
        id: 'electoral-college',
        date: 'December',
        title: 'Electoral College Votes',
        icon: '🏛️',
        content: `The electors meet in their respective states to officially cast their votes for President and Vice President. A candidate needs a majority of electoral votes (at least 270 out of 538) to win.`
    },
    {
        id: 'inauguration',
        date: 'January 20th',
        title: 'Inauguration Day',
        icon: '🎊',
        content: `The President-elect and Vice President-elect take the oath of office and officially begin their four-year term.`
    }
];

const faqs = {
    "how to register": "You can register to vote online, by mail, or in-person at your local election office or DMV. Check vote.gov for your specific state's rules.",
    "when is election day": "Election Day is strictly the Tuesday following the first Monday in November.",
    "what is the electoral college": "The Electoral College is a process where 538 electors cast votes to decide the President and Vice President of the United States. A majority of 270 electoral votes is required to win.",
    "can i vote early": "Yes, most states offer early voting or mail-in voting. Dates and rules vary heavily by state, so check with your local election office.",
    "who can vote": "Generally, you must be a U.S. citizen, meet your state's residency requirements, be 18 years old on or before Election Day, and be registered to vote by your state's deadline.",
    "what to bring": "Voter ID requirements vary by state. Some require photo ID, some accept non-photo ID, and some require no ID if you are already registered. Check your state's specific laws."
};

const suggestedQuestions = [
    "How to register?",
    "When is Election Day?",
    "What is the Electoral College?",
    "Can I vote early?",
    "Who can vote?"
];

// Initialize Timeline
function initTimeline() {
    const timelineContainer = document.getElementById('timeline');
    
    electionTimelineData.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'timeline-item';
        if (index === 0) itemEl.classList.add('active'); // Open first by default
        
        itemEl.innerHTML = `
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-title">
                ${item.title}
                <span class="timeline-icon">${item.icon}</span>
            </div>
            <div class="timeline-content">${item.content}</div>
        `;
        
        itemEl.addEventListener('click', () => {
            // Toggle active state
            const isActive = itemEl.classList.contains('active');
            
            // Optional: Close others (accordion style)
            document.querySelectorAll('.timeline-item').forEach(el => el.classList.remove('active'));
            
            if (!isActive) {
                itemEl.classList.add('active');
            }
        });
        
        timelineContainer.appendChild(itemEl);
    });
}

// Initialize Assistant
function initAssistant() {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const suggestionsContainer = document.getElementById('suggested-questions');

    // Add suggested questions
    suggestedQuestions.forEach(q => {
        const chip = document.createElement('div');
        chip.className = 'suggestion-chip';
        chip.textContent = q;
        chip.addEventListener('click', () => {
            handleUserMessage(q);
        });
        suggestionsContainer.appendChild(chip);
    });

    function addMessage(text, sender) {
        const msgEl = document.createElement('div');
        msgEl.className = \`message \${sender}\`;
        msgEl.innerHTML = \`<div class="message-content">\${text}</div>\`;
        chatBox.appendChild(msgEl);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotResponse(input) {
        const lowerInput = input.toLowerCase();
        let foundResponse = "I'm not entirely sure about that specific detail. I recommend checking out vote.gov or your local election office for the most accurate information.";
        
        for (const [key, value] of Object.entries(faqs)) {
            if (lowerInput.includes(key.toLowerCase().replace('?', ''))) {
                foundResponse = value;
                break;
            }
        }
        
        // Simple fallback matching
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            foundResponse = "Hello! I'm ready to help you navigate the election process. What would you like to know?";
        }
        
        return foundResponse;
    }

    function handleUserMessage(text) {
        if (!text.trim()) return;
        
        // Add user message
        addMessage(text, 'user');
        userInput.value = '';
        
        // Disable input briefly
        userInput.disabled = true;
        sendBtn.disabled = true;
        
        // Simulate thinking delay
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, 'bot');
            
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }, 600);
    }

    sendBtn.addEventListener('click', () => {
        handleUserMessage(userInput.value);
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserMessage(userInput.value);
        }
    });
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    initTimeline();
    initAssistant();
});
