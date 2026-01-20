// Mock AI logic

const analyzeTicket = (subject, content) => {
    // Simple keyword matching for demo purposes
    const lowerText = (subject + ' ' + content).toLowerCase();

    let category = 'other';
    if (lowerText.includes('bill') || lowerText.includes('payment') || lowerText.includes('invoice')) {
        category = 'billing';
    } else if (lowerText.includes('login') || lowerText.includes('password') || lowerText.includes('access')) {
        category = 'login';
    } else if (lowerText.includes('bug') || lowerText.includes('error') || lowerText.includes('fail')) {
        category = 'bug';
    } else if (lowerText.includes('feature') || lowerText.includes('add')) {
        category = 'feature';
    }

    let sentiment = 'neutral';
    if (lowerText.includes('angry') || lowerText.includes('terrible') || lowerText.includes('bad') || lowerText.includes('fail')) {
        sentiment = 'angry';
    } else if (lowerText.includes('happy') || lowerText.includes('good') || lowerText.includes('great') || lowerText.includes('thanks')) {
        sentiment = 'happy';
    }

    return { category, sentiment };
};

const generateAiReply = (ticket, lastMessage) => {
    const { category, sentiment, subject } = ticket;

    let opening = "Hello, thank you for reaching out.";
    if (sentiment === 'angry') {
        opening = "We apologize for the inconvenience and appreciate your patience.";
    }

    let body = "We have received your ticket regarding '" + subject + "'.";

    switch (category) {
        case 'billing':
            body += " A billing specialist will review your invoice details shortly.";
            break;
        case 'login':
            body += " Please try resetting your password using the 'Forgot Password' link. If that fails, let us know.";
            break;
        case 'bug':
            body += " Our engineering team has been notified of this issue.";
            break;
        default:
            body += " A support agent will review your case as soon as possible.";
    }

    return `${opening} ${body} Is there anything else we can help you with?`;
};

module.exports = {
    analyzeTicket,
    generateAiReply
};
