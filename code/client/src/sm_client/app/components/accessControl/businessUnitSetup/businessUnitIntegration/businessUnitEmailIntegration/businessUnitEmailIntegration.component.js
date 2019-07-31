// LINT_TAG 35803145BF21C6CA8E865A1205F02AA33FD6169BA73FEA5AD2538DF4C615B749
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