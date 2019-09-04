'use strict';
import template from './capabilityCodeQuery.html!text';
import controller from './capabilityCodeQuery.controller';

let capabilityCodeQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default capabilityCodeQueryComponent;
