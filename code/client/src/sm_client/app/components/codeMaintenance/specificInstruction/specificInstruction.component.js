'use strict';

import template from './specificInstruction.html!text';
import controller from './specificInstructionState.controller';

let specificInstructionComponent = function() {
    return {
        template,
        controller,
        restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default specificInstructionComponent;