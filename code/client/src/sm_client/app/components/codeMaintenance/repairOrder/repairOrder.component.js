// LINT_TAG 98EE27D85A1AF277354A08708FC0E79081376205D9CA7D5DD141A2C234C14960
'use strict';
import template from './repairOrder.html!text';
import controller from './repairOrderState.controller';

let repairOrderComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default repairOrderComponent;