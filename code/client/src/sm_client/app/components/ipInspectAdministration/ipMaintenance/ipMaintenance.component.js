// LINT_TAG DF723544090A55FC60EB49E2CF6B5C7F49C76F16032E48473609E1A89CF29447
'use strict';

import template from './ipMaintenance.html-modified.js';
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
