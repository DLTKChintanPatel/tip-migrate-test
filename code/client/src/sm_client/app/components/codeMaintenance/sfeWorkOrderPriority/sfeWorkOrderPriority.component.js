// LINT_TAG 91510ACA463C188565F0398E9C31536134FC83960BB871BFD3A4EC22FC7E44CB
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