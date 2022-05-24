// LINT_TAG 62F2870E560DEEECCEDA1930ACB73EAFA737240410FFB2FF71917C81C7CC54F5
'use strict';
import template from './logEventsQuery.html-modified.js';
import controller from './logEventsQuery.controller';

let logEventsQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsQueryComponent;
