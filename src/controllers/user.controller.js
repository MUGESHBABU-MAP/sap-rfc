const UserService = require('../services/user.service');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');

class UserController {
  static async getUser(req, res) {
    const startTime = Date.now();
    try {
      const { username } = req.params;
      const userDetails = await UserService.getUserDetails(username);
      
      return sendSuccess(res, userDetails, startTime);
    } catch (error) {
      logger.error(`UserController getUser error for ${req.params.username}`, error);
      // Return 404 for User not found type errors if appropriate, else 500
      const status = error.message.includes('not exist') ? 404 : 500;
      return sendError(res, error, status);
    }
  }
}

module.exports = UserController;
