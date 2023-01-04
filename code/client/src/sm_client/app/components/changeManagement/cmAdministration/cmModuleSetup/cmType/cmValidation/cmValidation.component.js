// LINT_TAG B13A041895C886FBD52E65D2FD2520EFACDB67DAFE37EE43B0DC7A7A07CA7039
'use strict';
import template from './cmValidation.html-modified.js';
import controller from './cmValidation.controller';

let cmValidationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmValidationComponent;

