/**
 * Safely extracts an error message from various possible error object formats
 * @param error - The error object from API calls or other sources
 * @returns A safe string representation of the error message
 */
export function getErrorMessage(error: any): string {
  // If it's already a string, return it
  if (typeof error === 'string') {
    // Check if it's a known generic error message and provide better context
    if (error === 'Network Error') {
      return 'Unable to connect to the server. Please check your internet connection and try again.';
    }
    return error;
  }

  // Handle axios error response
  if (error?.response?.data) {
    const responseData = error.response.data;

    // Look for common error message fields
    if (responseData?.detail) return String(responseData.detail);
    if (responseData?.message) return String(responseData.message);
    if (responseData?.error) return String(responseData.error);

    // If response data is a string, return it
    if (typeof responseData === 'string') return responseData;

    // If response data is an object with multiple properties, try to extract meaningful info
    if (typeof responseData === 'object') {
      // Look for detail field in the response data object
      if (responseData.hasOwnProperty('detail')) {
        return String(responseData.detail);
      }

      // Look for message field in the response data object
      if (responseData.hasOwnProperty('message')) {
        return String(responseData.message);
      }

      // Look for error field in the response data object
      if (responseData.hasOwnProperty('error')) {
        return String(responseData.error);
      }
    }
  }

  // Handle direct error object properties
  if (error?.detail) return String(error.detail);
  if (error?.message) return String(error.message);
  if (error?.error) return String(error.error);

  // Check for common network error patterns
  if (error?.isAxiosError) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      return 'Unable to connect to the server. Please check your internet connection and try again.';
    }
    if (error.code === 'ECONNABORTED') {
      return 'Request timed out. Please check your internet connection and try again.';
    }
    if (error.code === 'ENOTFOUND') {
      return 'Unable to reach the server. Please try again later.';
    }
  }

  // If it's an error instance, use its message
  if (error instanceof Error) {
    if (error.message === 'Network Error') {
      return 'Unable to connect to the server. Please check your internet connection and try again.';
    }
    return error.message;
  }

  // Fallback: convert to string but avoid [object Object]
  try {
    if (typeof error === 'object') {
      // Try to find the most likely error message field
      const errorObj = error as Record<string, any>;
      for (const key of ['detail', 'message', 'error', 'reason']) {
        if (key in errorObj && typeof errorObj[key] === 'string') {
          return errorObj[key];
        }
      }

      // Check for specific error codes that indicate network problems
      if (errorObj?.code === 'ERR_NETWORK' || errorObj?.message === 'Network Error') {
        return 'Unable to connect to the server. Please check your internet connection and try again.';
      }

      // If we still can't find a string message, return a generic message
      return 'An error occurred';
    }
  } catch (e) {
    // Safety fallback
    return 'An error occurred';
  }

  return String(error || 'An error occurred');
}

/**
 * Checks if an error object represents a network or connection error
 */
export function isNetworkError(error: any): boolean {
  if (!error) return false;

  // Check for common network error indicators
  return (
    error?.isAxiosError ||
    error?.code === 'NETWORK_ERROR' ||
    error?.code === 'ECONNABORTED' ||
    error?.message?.includes('Network Error') ||
    error?.message?.includes('Failed to fetch') ||
    error?.message?.includes('timeout')
  );
}