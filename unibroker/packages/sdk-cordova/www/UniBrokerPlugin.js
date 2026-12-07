var exec = require('cordova/exec');

var UniBrokerPlugin = {
    connectAccount: function(broker, credentials, success, error) {
        exec(success, error, 'UniBrokerPlugin', 'connectAccount', [broker, credentials]);
    },
    getOrders: function(broker, accountId, success, error) {
        exec(success, error, 'UniBrokerPlugin', 'getOrders', [broker, accountId]);
    },
    placeOrder: function(orderPayload, success, error) {
        exec(success, error, 'UniBrokerPlugin', 'placeOrder', [orderPayload]);
    }
};

module.exports = UniBrokerPlugin;
