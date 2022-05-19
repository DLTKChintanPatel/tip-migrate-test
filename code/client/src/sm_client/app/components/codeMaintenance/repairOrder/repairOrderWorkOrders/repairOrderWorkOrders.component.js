// LINT_TAG 9646681C6E3752F337A9EBAEE8965070B1365E2CF1A158D535C59C5B0F4FE0A0
'use strict';
import template from './repairOrderWorkOrders.html-modified.js';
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
