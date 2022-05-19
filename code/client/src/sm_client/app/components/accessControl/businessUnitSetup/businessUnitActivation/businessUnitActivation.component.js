// LINT_TAG 2DF02971DDE52C530301A11E7A70A3B5BA38C1D2A0763C165B243D14C25C7E15
'use strict';
import template from './businessUnitActivation.html-modified.js';
import controller from './businessUnitActivation.controller';

let businessUnitActivationComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default businessUnitActivationComponent;