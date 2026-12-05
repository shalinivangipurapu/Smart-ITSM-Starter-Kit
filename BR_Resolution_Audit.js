(function executeRule(current, previous) {
    // Before Business Rule: Update only
    var RESOLVED = '6';

    if (current.getValue('state') == RESOLVED) {
        if (gs.nil(current.getValue('resolution_notes'))) {
            gs.addErrorMessage('Please enter Resolution Notes before resolving this incident.');
            current.setAbortAction(true);
            return;
        }

        // Stamp audit fields only on the first transition into Resolved.
        if (previous.getValue('state') != RESOLVED) {
            current.setValue('resolved_at', new GlideDateTime());
            current.setValue('resolved_by', gs.getUserID());
        }
    }
})(current, previous);