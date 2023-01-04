// LINT_TAG 9727CB6B86F9F2A9D2379497CB0C25AA700F8F9F62ECF4FB12A048104622D15
'use strict';
import template from './assetRepairQuery.html-modified.js';
import controller from './assetRepairQuery.controller';

let assetRepairQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairQueryComponent;
