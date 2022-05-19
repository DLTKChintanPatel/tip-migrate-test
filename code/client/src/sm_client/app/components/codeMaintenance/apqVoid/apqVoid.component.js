// LINT_TAG BF9A92D1DD02F11EB919DA93300C49794001A9F6DF40E9308F0EF942731437E8
'use strict';
import template from './apqVoid.html-modified.js';
import controller from './apqVoidState.controller';

let APQVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default APQVoidComponent;