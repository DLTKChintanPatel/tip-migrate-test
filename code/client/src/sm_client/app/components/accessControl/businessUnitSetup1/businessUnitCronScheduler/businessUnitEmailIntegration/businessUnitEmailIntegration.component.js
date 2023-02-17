// LINT_TAG C142F078E931E9A5BD8E5504B50BC182972E8DFF08362281F0C50CF9CC24D581
'use strict';
import template from './businessUnitEmailIntegration.html-modified.js';
import controller from './businessUnitEmailIntegrationState.controller';

let businessUnitEmailIntegrationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitEmailIntegrationComponent;
