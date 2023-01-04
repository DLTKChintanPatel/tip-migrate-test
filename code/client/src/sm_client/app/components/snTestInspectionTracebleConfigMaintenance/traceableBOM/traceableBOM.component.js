// LINT_TAG 9274BEE318F2AD867B1ADC0B8F271B70F6E605AE9A85D0A2FBD753514F6D38C7
'use strict';
import template from './traceableBOM.html-modified.js';
import controller from './traceableBOMState.controller';

let TraceableBOMComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default TraceableBOMComponent;
