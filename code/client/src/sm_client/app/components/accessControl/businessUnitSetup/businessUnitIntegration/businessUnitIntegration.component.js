// LINT_TAG 4CD4F38A9CE3E918AFEAD8B2B80981CA28429065790C7D8D05AE04BBF4B949AF
'use strict';
import template from './businessUnitIntegration.html!text';
import controller from './businessUnitIntegrationState.controller';

let businessUnitIntegrationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitIntegrationComponent;