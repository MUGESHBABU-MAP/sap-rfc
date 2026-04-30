const sapClient = require('../sap/client');
const logger = require('../utils/logger');

class UserService {
  /**
   * Gets details for a specific user using BAPI_USER_GET_DETAIL.
   */
  static async getUserDetails(username) {
    try {
      if (!username) {
        throw new Error('Username is required');
      }

      // Note: BAPI_USER_GET_DETAIL username must generally be uppercased in SAP
      const upperUsername = username.toUpperCase();
      
      const response = await sapClient.call('BAPI_USER_GET_DETAIL', {
        USERNAME: upperUsername
      });

      // Check if there are Return messages that indicate an error (type 'E')
      if (response.RETURN && response.RETURN.length > 0) {
        const errors = response.RETURN.filter(msg => msg.TYPE === 'E');
        if (errors.length > 0) {
          throw new Error(errors.map(e => e.MESSAGE).join(', '));
        }
      }

      return {
        username: upperUsername,
        address: response.ADDRESS || null,
        company: response.COMPANY || null,
        logondata: response.LOGONDATA || null,
        defaults: response.DEFAULTS || null
      };
    } catch (error) {
      logger.error(`UserService Error fetching user ${username}`, error.message);
      throw error;
    }
  }
}

module.exports = UserService;
