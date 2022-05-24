// LINT_TAG 899C59BE6EACF8AAF2399E1ABDA302AC3F84E176D6C3FC9C346AC15BC48DF596
'use strict';
import template from './fmeProcessing.html-modified.js';
import controller from './fmeProcessing.controller';

let fmeProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessingComponent;
