// LINT_TAG 69BA42A7802A703C942473EDE038A131BEB7C0B4DD9000A675B6DACD4B6F91ED
'use strict';
import template from './dmEscalation.html-modified.js';
import controller from './dmEscalationState.controller';

let dmEscalationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmEscalationComponent;