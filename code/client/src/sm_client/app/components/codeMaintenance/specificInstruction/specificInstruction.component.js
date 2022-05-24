'use strict';

import template from './specificInstruction.html-modified.js';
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