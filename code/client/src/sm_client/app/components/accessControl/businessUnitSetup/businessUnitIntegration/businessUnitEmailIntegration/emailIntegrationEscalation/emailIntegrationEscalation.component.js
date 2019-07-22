// LINT_TAG 6DB4C7AD9AA93A770EE66F57BAF27FF6F1050F9A68CF2A736327BD3E6D4A71F1
'use strict';
import template from './emailIntegrationEscalation.html!text';
import controller from './emailIntegrationEscalation.controller';

let emailIntegrationEscalationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default emailIntegrationEscalationComponent;