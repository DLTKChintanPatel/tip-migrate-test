// LINT_TAG DC8184DC3BF1A24FC2BA5A600A8556029BAAE9F2CDF1D3F4D76398769B32F7C7
'use strict';
import template from './workOrderStepRelation.html-modified.js';
import controller from './workOrderStepRelation.controller';

let workOrderStepRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default workOrderStepRelationComponent;
