// LINT_TAG 8F7C405745229977ADE7AC9E03F4CA07E4BC8D697B6C6EFE3B5ED51FD2C7989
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