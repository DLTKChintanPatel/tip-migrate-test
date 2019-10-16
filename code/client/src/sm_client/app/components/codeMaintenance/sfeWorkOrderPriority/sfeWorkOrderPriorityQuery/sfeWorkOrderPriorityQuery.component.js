// LINT_TAG 1EFEA7000164D89A4222B2EAD011C10385DE764369ED855ABA46B49203E98402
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
