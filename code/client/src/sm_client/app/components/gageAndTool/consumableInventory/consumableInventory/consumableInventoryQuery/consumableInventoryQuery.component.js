// LINT_TAG 536675C1DDD7738EC9B41481E5D326C764AB12C5DC9D3E375B95AA886A1FC020
'use strict';

import template from './consumableInventoryQuery.html-modified.js';
import controller from './consumableInventoryQuery.controller';

let consumableInventoryQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableInventoryQueryComponent;
