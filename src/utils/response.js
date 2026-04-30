// src/utils/response.js

/**
 * Standardize API response format with optional metadata
 */
function sendSuccess(res, data, startTime) {
  const executionTimeMs = startTime ? Date.now() - startTime : undefined;
  
  const responseData = {
    success: true,
    data,
    metadata: {
      timestamp: new Date().toISOString()
    }
  };

  if (executionTimeMs !== undefined) {
    responseData.metadata.executionTimeMs = executionTimeMs;
  }

  return res.status(200).json(responseData);
}

function sendError(res, error, statusCode = 500) {
  return res.status(statusCode).json({
    success: false,
    error: error.message || String(error)
  });
}

module.exports = {
  sendSuccess,
  sendError
};
