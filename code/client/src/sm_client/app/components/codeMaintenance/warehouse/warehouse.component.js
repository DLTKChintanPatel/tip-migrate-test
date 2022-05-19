// LINT_TAG DFA21976236FAC50EA82DE73839871CA6D8AE381FCE1CDE58C3AA4BF3C3DD7D3
'use strict';
import template from './warehouse.html-modified.js';
import controller from './warehouseState.controller';

let warehouseComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default warehouseComponent;