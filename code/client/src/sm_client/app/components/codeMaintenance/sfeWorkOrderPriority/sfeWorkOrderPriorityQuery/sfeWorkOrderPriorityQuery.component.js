// LINT_TAG 28610184AAF3AF0ACFB0F400A6BF133FD459EE8A4E98CD37B47251D1EFCB8A9A
'use strict';

import template from './sfeWorkOrderPriorityQuery.html!text';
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
