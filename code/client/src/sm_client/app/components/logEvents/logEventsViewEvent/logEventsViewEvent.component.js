// LINT_TAG FE408D5FA63A081812CCA07F7029A090BB529EAC500000B624912406EF3D3A98
'use strict';
import template from './logEventsViewEvent.html-modified.js';
import controller from './logEventsViewEvent.controller';

let logEventsViewEventComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsViewEventComponent;
