// LINT_TAG 5A97FA0784781A1E0DECEE9B09A986F2BD31FCFF19F65E46CB221AB5DD0D52FC
'use strict';
import template from './businessUnitEmailIntegration.html!text';
import controller from './businessUnitEmailIntegration.controller';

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