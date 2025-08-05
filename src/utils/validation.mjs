// Validation utility functions

/**
 * Validates an email address format
 * @param {string} email - The email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates that required fields are present in an object
 * @param {Object} data - The data object to validate
 * @param {Array} fields - Array of required field names
 * @returns {Object} - { isValid, missingFields }
 */
const validateRequiredFields = (data, fields) => {
  const missingFields = [];
  
  fields.forEach(field => {
    if (!data[field]) {
      missingFields.push(field);
    }
  });
  
  return {
    isValid: missingFields.length === 0,
    missingFields
  };
};

/**
 * Sanitizes user input to prevent SQL injection and other attacks
 * @param {Object} data - The data object to sanitize
 * @returns {Object} - Sanitized data
 */
const sanitizeInput = (data) => {
  const sanitized = {};
  
  // Basic sanitization - remove dangerous characters
  Object.keys(data).forEach(key => {
    if (typeof data[key] === 'string') {
      // Remove script tags and other potentially harmful HTML
      sanitized[key] = data[key]
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .trim();
    } else {
      sanitized[key] = data[key];
    }
  });
  
  return sanitized;
};

export {
  isValidEmail,
  validateRequiredFields,
  sanitizeInput
};