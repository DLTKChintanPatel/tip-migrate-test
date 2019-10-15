// LINT_TAG CBF7B6F2A17BB76D7BFA2E8EF9438168A1F5AA0DF8CF459F027AF29C8ED99B98
'use strict';

import template from './sfeWorkOrderPriorityFormView.html!text';
import controller from './sfeWorkOrderPriorityFormView.controller';

let sfeWorkOrderPriorityFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeWorkOrderPriorityFormViewComponent;
