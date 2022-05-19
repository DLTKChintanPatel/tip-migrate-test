// LINT_TAG E73B2F7A6F9CA9B00539075BC4AD3842F196FCEBC75866CA569D86BB8720B05E
'use strict';

import template from './rskVoidQuery.html-modified.js';
import controller from './rskVoidQuery.controller';

let rskVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskVoidQueryComponent;