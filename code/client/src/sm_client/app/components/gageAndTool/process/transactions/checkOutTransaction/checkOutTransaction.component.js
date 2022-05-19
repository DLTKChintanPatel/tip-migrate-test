// LINT_TAG 1BE4918C04DCD70F56F4C2B73225D01C9FAF8ADFA899845026E05030FDE67AEE
'use strict';
import template from './checkOutTransaction.html-modified.js';
import controller from './checkOutTransactionState.controller';

let checkOutTransactionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default checkOutTransactionComponent;