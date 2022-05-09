'use strict';
import template from './capabilityCodeList.html';
import controller from './capabilityCodeList.controller';

let capabilityCodeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default capabilityCodeListComponent;
