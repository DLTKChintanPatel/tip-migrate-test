// LINT_TAG E39685E5D86881DF1F4C531EF1CD23B1571E7C070FE8D12CB0F3E33F5C319002
'use strict';
import template from './approvalGroupSupplierAccess.html-modified.js';
import controller from './approvalGroupSupplierAccess.controller';

let approvalGroupSupplierAccessComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default approvalGroupSupplierAccessComponent;
