// LINT_TAG 2324A2F2C96857366C4E52E07C7FFA8487A56123FAD3A2503402827BC7270042
'use strict';
import template from './repairOrderWorkOrders.html!text';
import controller from './repairOrderWorkOrders.controller';

let repairOrderWorkOrdersComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default repairOrderWorkOrdersComponent;
