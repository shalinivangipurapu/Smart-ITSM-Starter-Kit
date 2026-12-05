(function executeRule(current, previous /* null when async */) {
    // Before Business Rule: Insert + Update
    // Only assign a group when one has not already been selected.
    if (!current.getValue('assignment_group')) {
        var groupByCategory = {
            'hardware': 'IT - Hardware Support',
            'software': 'IT - Software Support',
            'network': 'IT - Network Support',
            'access': 'IT - Access Support',
            'other': 'IT - General Support'
        };

        var category = current.getValue('category');
        var groupName = groupByCategory[category];

        if (groupName) {
            var group = new GlideRecord('sys_user_group');
            group.addQuery('name', groupName);
            group.setLimit(1);
            group.query();

            if (group.next()) {
                current.setValue('assignment_group', group.getUniqueValue());
            }
        }
    }
})(current, previous);