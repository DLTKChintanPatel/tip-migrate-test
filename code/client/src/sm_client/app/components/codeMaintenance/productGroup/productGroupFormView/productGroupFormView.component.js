// LINT_TAG 70E61033DB9196F33935A0E0F6DFA1617C1D400EA91804DDD91C1B6AB084D81
'use strict';
import template from './productGroupFormView.html!text';
import controller from './productGroupFormView.controller';

let productGroupFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupFormViewComponent;
