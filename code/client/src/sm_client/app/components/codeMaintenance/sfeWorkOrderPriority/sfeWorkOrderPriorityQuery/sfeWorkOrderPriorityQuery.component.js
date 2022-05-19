// LINT_TAG 6CAFD21048F70D23F9CE291683C9B8547F60E74699E5D72F470A43351CD5B7F2
'use strict';

import template from './sfeWorkOrderPriorityQuery.html-modified.js';
import controller from './sfeWorkOrderPriorityQuery.controller';

let sfeWorkOrderPriorityQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeWorkOrderPriorityQueryComponent;
