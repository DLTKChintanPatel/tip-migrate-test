// LINT_TAG 3CF2C5CFCE915B926155F0442A5611D5DB4202D330745EE47A5F7555B467F595
'use strict';
import template from './outTransaction.html-modified.js';
import controller from './outTransaction.controller';

let outTransactionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default outTransactionComponent;