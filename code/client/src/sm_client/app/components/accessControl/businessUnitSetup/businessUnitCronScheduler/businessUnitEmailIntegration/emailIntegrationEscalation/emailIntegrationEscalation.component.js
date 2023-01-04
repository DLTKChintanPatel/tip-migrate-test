// LINT_TAG 8C8CA0DA17F1315FA437932A298F8F020BAEF2CCAE48A54A3491022EAF4D9E4E
'use strict';
import template from './emailIntegrationEscalation.html-modified.js';
import controller from './emailIntegrationEscalationState.controller';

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