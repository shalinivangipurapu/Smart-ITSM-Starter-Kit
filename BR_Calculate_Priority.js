(function executeRule(current, previous /* null when async */) {
    // Before Business Rule: Insert + Update
    // Priority matrix: impact rows, urgency columns.
    var matrix = {
        '1': { '1': '1', '2': '2', '3': '3' },
        '2': { '1': '2', '2': '3', '3': '4' },
        '3': { '1': '3', '2': '4', '3': '5' }
    };

    var impact = current.getValue('impact');
    var urgency = current.getValue('urgency');

    if (matrix[impact] && matrix[impact][urgency]) {
        current.setValue('priority', matrix[impact][urgency]);
    }
})(current, previous);