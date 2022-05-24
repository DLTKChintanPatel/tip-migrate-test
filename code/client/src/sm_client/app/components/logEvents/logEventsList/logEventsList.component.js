// LINT_TAG AA89667F76A357BC8833769422F2E14223B126F048ECE2CBA3D00183EE16453B
'use strict';
import template from './logEventsList.html-modified.js';
import controller from './logEventsList.controller';

let logEventsListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsListComponent;
