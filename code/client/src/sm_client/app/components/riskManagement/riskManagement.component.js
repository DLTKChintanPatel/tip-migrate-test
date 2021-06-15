'use strict';
import template from './riskManagement.html!text';
import controller from './riskManagementState.controller';

let riskManagementComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riskManagementComponent;