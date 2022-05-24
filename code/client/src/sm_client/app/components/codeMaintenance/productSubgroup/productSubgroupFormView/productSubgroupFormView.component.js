// LINT_TAG EAAF092C7866CCA1AD411A14FEB92E13CBC209EBD819998DF97EFAA54DF697B
'use strict';
import template from './productSubgroupFormView.html-modified.js';
import controller from './productSubgroupFormView.controller';

let productSubgroupFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupFormViewComponent;
