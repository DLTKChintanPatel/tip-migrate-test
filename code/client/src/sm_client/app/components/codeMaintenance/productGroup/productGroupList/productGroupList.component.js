// LINT_TAG 86FDC0B5804FBA27C0925F807A3560C8FB3BA49D0D97F3A3A7B80E3122FE2B5D
'use strict';
import template from './productGroupList.html!text';
import controller from './productGroupList.controller';

let productGroupListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupListComponent;
