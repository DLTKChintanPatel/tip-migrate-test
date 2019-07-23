// LINT_TAG 7442F4B8296508A945A4369FB0528C35CCFE57B2AFB7D463EFD80EFAB37C2661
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