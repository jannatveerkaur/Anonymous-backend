export function validateFeedback(feedback: any) {
    const { category, message, rating } = feedback || {};
    const errors = [];

    if (!category || typeof category !== 'string') {
        errors.push('Category is required and must be a string.');
    }

    if (!message || typeof message !== 'string' || message.length < 10) {
        errors.push('Message is required and must be at least 10 characters long.');
    }

    if (rating === undefined || typeof rating !== 'number' || rating < 1 || rating > 5) {
        errors.push('Rating is required and must be a number between 1 and 5.');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

export function validateUser(user: any) {
    const { email, password } = user || {};
    const errors = [];

    if (!email || typeof email !== 'string' || !/\S+@\S+\.\S+/.test(email)) {
        errors.push('A valid email is required.');
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        errors.push('Password is required and must be at least 6 characters long.');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}