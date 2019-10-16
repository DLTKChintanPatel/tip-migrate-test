// LINT_TAG 3775ACBA4194AF3F7866BFA5C328D50A817BBB46B668CCA8A3815D1D37F1D703
'use strict';

import template from './sfeWorkOrderPriorityList.html!text';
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
