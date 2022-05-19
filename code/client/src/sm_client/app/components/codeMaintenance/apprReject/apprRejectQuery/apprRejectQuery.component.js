// LINT_TAG 3B9F33503C219DF3B426353DA630BA8006E61E2C302B045D4FBFF67D64BCF5A1
'use strict';
import template from './apprRejectQuery.html-modified.js';
import controller from './apprRejectQuery.controller';

let apprRejectQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apprRejectQueryComponent;
