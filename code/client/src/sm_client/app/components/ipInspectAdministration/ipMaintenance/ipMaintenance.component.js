// LINT_TAG E82849EFD04D36BB8353A7FCCF10FD8754C3BEC4EE321EB67CC98811366C3CC4
'use strict';

import template from './ipMaintenance.html!text';
import controller from './ipMaintenanceState.controller';

let IpMaintenanceComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default IpMaintenanceComponent;
