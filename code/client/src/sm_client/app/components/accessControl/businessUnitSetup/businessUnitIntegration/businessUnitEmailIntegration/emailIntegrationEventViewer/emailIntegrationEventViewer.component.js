// LINT_TAG 2F5C3870B49D43C35B3C4D1ABADC9E9D176648CF6BEC7BC002C787D8591A076D
'use strict';
import template from './emailIntegrationEventViewer.html!text';
import controller from './emailIntegrationEventViewer.controller';

let emailIntegrationEventViewerComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default emailIntegrationEventViewerComponent;