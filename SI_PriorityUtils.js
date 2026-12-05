var SITSPriorityUtils = Class.create();
SITSPriorityUtils.prototype = {
    initialize: function() {},

    calculate: function(impact, urgency) {
        var matrix = {
            '1': { '1': '1', '2': '2', '3': '3' },
            '2': { '1': '2', '2': '3', '3': '4' },
            '3': { '1': '3', '2': '4', '3': '5' }
        };
        return (matrix[impact] && matrix[impact][urgency]) ? matrix[impact][urgency] : '';
    },

    type: 'SITSPriorityUtils'
};