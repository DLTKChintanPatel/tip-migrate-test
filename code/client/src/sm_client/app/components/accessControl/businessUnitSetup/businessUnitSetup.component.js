// LINT_TAG BA9BD62ACF4C77DAB87D7152580E122A7F2154804E1ADF497278F67A3BF30E00
'use strict';
import template from './businessUnitSetup.html-modified.js';
import controller from './businessUnitSetupState.controller';

let businessUnitSetupComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default businessUnitSetupComponent;