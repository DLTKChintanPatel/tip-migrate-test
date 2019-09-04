// LINT_TAG 50DA7ABFD0F29C9A7A42920231B73E4D7BE9ECB9FAAB539E21655EEC89D22363
'use strict';
import template from './capabilityCode.html!text';
import controller from './capabilityCode.controller';

let capabilityCodeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default capabilityCodeComponent;