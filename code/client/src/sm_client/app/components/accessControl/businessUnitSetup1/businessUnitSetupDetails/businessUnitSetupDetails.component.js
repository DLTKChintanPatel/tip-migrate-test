// LINT_TAG DB6F2F3B3A8B3890EA6E2EF36C3D71AAA77E967F695629C1A6521B65DF3A3948
'use strict';
import template from './businessUnitSetupDetails.html-modified.js';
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