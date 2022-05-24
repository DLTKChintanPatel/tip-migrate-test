// LINT_TAG F735B3C674030043CF88DA3649BF336E6DD14E3CB292B233B830817C63AA26B7
'use strict';

import template from './consumableInventoryList.html-modified.js';
import controller from './consumableInventoryList.controller';

let consumableInventoryListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableInventoryListComponent;
