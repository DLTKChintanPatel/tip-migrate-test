// LINT_TAG 1F441E051EA11418411E4198BEBDD245EF29CE773F1E49663AA36A9F491E0DAA
'use strict';
import template from './emailIntegrationEventViewer.html-modified.js';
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