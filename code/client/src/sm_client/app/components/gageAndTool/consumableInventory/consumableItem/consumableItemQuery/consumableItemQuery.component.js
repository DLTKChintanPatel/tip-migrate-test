// LINT_TAG 287EFF2CBE8AF3B2D469E651269ED84BD58489F8745EEA66C10BDE90A89CD94A
'use strict';

import template from './consumableItemQuery.html-modified.js';
import controller from './consumableItemQuery.controller';

let consumableItemQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableItemQueryComponent;
