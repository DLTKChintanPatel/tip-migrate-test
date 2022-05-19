// LINT_TAG D212F87A698C843D459F289BAA05DD046D03D49C738B0BC68ED393662E91FDA5
'use strict';
import template from './consumableTransaction.html-modified.js';
import controller from './consumableTransactionState.controller';

let consumableTransactionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableTransactionComponent;