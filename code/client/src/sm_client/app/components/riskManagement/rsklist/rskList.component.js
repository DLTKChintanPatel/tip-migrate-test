// LINT_TAG 584F37D2F2529D8B41C5FD083F61FEFB90DB79DD4690239DFB3A6D99B8EE62F9
'use strict';
import template from './rskList.html-modified.js';
import controller from './rskList.controller';

let rskListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskListComponent;