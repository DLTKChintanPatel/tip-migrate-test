// LINT_TAG 8036F1A3A873083DD684BE61CCE5019950F310B11E1FB6F74298DD6AD38E8781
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