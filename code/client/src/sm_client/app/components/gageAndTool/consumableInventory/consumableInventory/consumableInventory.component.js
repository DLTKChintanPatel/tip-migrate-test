// LINT_TAG CF60450AB2ED1E30A98B04CB85D95E7CAB9FAD95E9176E999E6912E835770744
'use strict';

import template from './consumableInventory.html-modified.js';
import controller from './consumableInventoryState.controller';

let consumableInventoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableInventoryComponent;