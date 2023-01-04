// LINT_TAG 24889B82591160F0DEDA2FCE1C05224B3D790A329325A6DA3D480E5C0485236C
'use strict';
import template from './customerMaster.html-modified.js';
import controller from './customerMasterState.controller';

let customerMasterComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default customerMasterComponent;