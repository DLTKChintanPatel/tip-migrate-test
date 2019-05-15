// LINT_TAG D052A475266B1D80220C25B60F0D28F4A14700C325F43388A555611383DE0E93
'use strict';
import template from './assetRepairList.html!text';
import controller from './assetRepairList.controller';

let assetRepairListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairListComponent;
