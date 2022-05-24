// LINT_TAG 3E0519B4260F8DA68D4786900EF07399ED430F43A0C1B463A0670CFE4A2460E2
'use strict';

import template from './sfeWorkOrderPriorityList.html-modified.js';
import controller from './sfeWorkOrderPriorityList.controller';

let sfeWorkOrderPriorityListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeWorkOrderPriorityListComponent;
