// LINT_TAG 3CBFBA7DF62D9FAF075EC548100E80120D8CAD5F6624EE7327FE2B0B16233A1D
'use strict';

import template from './mdManufacturingPlanRoutingApprovals.html-modified.js';
import controller from './mdManufacturingPlanRoutingApprovals.controller';

let mdManufacturingPlanRoutingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdManufacturingPlanRoutingComponent;