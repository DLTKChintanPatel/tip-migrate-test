// LINT_TAG AA0E5E7E8D1331243964E7974A9F0EAED31A5F630041F485D3D3212F429811AB
'use strict';
import template from './outToCustomer.html-modified.js';
import controller from './outToCustomer.controller';

let outToCustomer = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default outToCustomer;
