// LINT_TAG BD9A18ABB07263A8185C382921BA8D25610ACCB45AE1A30447DC839DC9C0EF47
'use strict';
import template from './businessUnitSetupDetails.html!text';
import controller from './businessUnitSetupDetails.controller';

let businessUnitSetupDetailsComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default businessUnitSetupDetailsComponent;