// LINT_TAG A1C23E7A44D321B6D9C489439C19FEF037EFF7B1CE304AB116673408304E99C5
'use strict';
import template from './RITraceability.html-modified.js';
import controller from './RITraceability.controller';

let RITraceabilityComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RITraceabilityComponent;
