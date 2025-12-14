/**
 * Utility functions for handling API errors with improved error codes
 */

/**
 * Get user-friendly error message from API error response
 * @param {Object} error - Axios error object
 * @param {string} defaultMessage - Default message if error details not available
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error, defaultMessage = 'An error occurred') => {
  const errorData = error?.response?.data || {};
  const errorCode = errorData.code;
  const status = error?.response?.status;
  let message = errorData.message || defaultMessage;

  // Handle specific error codes
  switch (errorCode) {
    case 'NO_STARTUP_PROFILE':
      message = 'Startup profile not found. Please complete your startup registration first.';
      break;
    case 'NOT_TEAM_LEADER':
      message = 'You are not a team leader. The team may not have been created during registration. Please contact support.';
      break;
    case 'PROFILE_NOT_FOUND':
      message = 'Profile not found. Please complete your registration.';
      break;
    case 'INVALID_ROLE':
      message = 'You are not authorized to access this resource.';
      break;
    case 'VALIDATION_ERROR':
      message = errorData.message || 'Invalid data provided. Please check all fields.';
      break;
    case 'MISSING_FIELDS':
      message = errorData.message || 'Required fields are missing.';
      break;
    default:
      // Use message from API or default
      message = errorData.message || message;
  }

  // Add suggestion if available
  if (errorData.suggestion) {
    message += `\n\n${errorData.suggestion}`;
  }

  // Handle HTTP status codes
  if (status === 401) {
    message = 'Please log in to continue.';
  } else if (status === 403) {
    if (!errorCode) {
      message = 'You do not have permission to perform this action.';
    }
  } else if (status === 404) {
    if (!errorCode) {
      message = 'Resource not found.';
    }
  } else if (status === 409) {
    message = errorData.message || 'A resource with this information already exists.';
  } else if (status === 500) {
    message = errorData.message || 'Server error. Please try again later or contact support.';
  }

  return message;
};

/**
 * Check if error is a specific error code
 * @param {Object} error - Axios error object
 * @param {string} code - Error code to check
 * @returns {boolean}
 */
export const hasErrorCode = (error, code) => {
  return error?.response?.data?.code === code;
};

/**
 * Get error code from error response
 * @param {Object} error - Axios error object
 * @returns {string|null} Error code or null
 */
export const getErrorCode = (error) => {
  return error?.response?.data?.code || null;
};

/**
 * Check if user needs to complete profile
 * @param {Object} error - Axios error object
 * @returns {boolean}
 */
export const needsProfileCompletion = (error) => {
  const code = getErrorCode(error);
  return code === 'NO_STARTUP_PROFILE' || code === 'PROFILE_NOT_FOUND';
};

/**
 * Check if user needs team setup
 * @param {Object} error - Axios error object
 * @returns {boolean}
 */
export const needsTeamSetup = (error) => {
  return hasErrorCode(error, 'NOT_TEAM_LEADER');
};

