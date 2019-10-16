// LINT_TAG EDB01E83BB284A4A800E4403F9AC8E5E780D56411BA81207681245489573199A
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
