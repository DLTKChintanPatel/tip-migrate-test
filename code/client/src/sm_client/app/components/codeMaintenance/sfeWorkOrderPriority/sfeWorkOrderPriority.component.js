// LINT_TAG EC705DB2E272A0134CABE54D477F9A4B71CB339EFE73CDC6B39D15C96BA8DF29
'use strict';

import template from './sfeWorkOrderPriority.html-modified.js';
import controller from './sfeWorkOrderPriorityState.controller';

let sfeWorkOrderPriorityComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeWorkOrderPriorityComponent;