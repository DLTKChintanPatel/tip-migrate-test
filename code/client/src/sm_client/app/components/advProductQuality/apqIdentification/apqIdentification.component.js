// LINT_TAG 9D0624A2436523844FAAAF199AB49FD4EAF4F76A7E4275C04FEA4960FF50CA64
'use strict';
import template from './apqIdentification.html!text';
import controller from './apqIdentification.controller';

let apqIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqIdentificationComponent;
