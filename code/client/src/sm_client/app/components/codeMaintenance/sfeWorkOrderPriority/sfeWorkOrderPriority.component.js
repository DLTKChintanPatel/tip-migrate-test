// LINT_TAG 3E085654B42A4AF92E7240A015C9399B047ECA873F7AA1EC48135EB823D8545E
'use strict';

import template from './sfeWorkOrderPriority.html!text';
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