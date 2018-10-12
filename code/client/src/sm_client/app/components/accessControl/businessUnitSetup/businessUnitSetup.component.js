// LINT_TAG CAAF2F8A924DB9091358B3539E5DED8494FFD42F143F55F497F8BAC8939F0434
'use strict';
import template from './businessUnitSetup.html!text';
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