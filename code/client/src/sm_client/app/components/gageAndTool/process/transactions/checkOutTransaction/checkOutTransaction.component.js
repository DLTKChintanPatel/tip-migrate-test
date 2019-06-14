// LINT_TAG 31D0C77CC9F3CFF5D560E49904C670DD9459628B0E0CD8E9FBD18C7520759579
'use strict';
import template from './checkOutTransaction.html!text';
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