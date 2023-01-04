// LINT_TAG AD309EDF214EE9A2DCFAF27BB673D48DEF6D4F02DDF0351C3BF2491BFED1FE4D
'use strict';
import template from './eventsList.html-modified.js';
import controller from './eventsList.controller';

let eventsListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default eventsListComponent;
