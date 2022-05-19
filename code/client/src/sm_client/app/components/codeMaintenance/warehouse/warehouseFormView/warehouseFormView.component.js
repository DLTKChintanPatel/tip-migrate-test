// LINT_TAG E604AD1FD623F5983335F83D1264AD4E9585601B975A83F7B5736C1AEB878562
'use strict';
import template from './warehouseFormView.html-modified.js';
import controller from './warehouseFormView.controller';

let warehouseFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default warehouseFormViewComponent;
