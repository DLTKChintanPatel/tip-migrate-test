// LINT_TAG 247F038AB90179ED3E08B82C3BB6D841EF17BE625E943F807DA554D60E059E3D
'use strict';

import template from './sfeWorkOrderPriorityFormView.html-modified.js';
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
