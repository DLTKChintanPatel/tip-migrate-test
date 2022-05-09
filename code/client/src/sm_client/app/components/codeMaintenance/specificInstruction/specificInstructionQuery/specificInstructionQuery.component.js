'use strict';

import template from './specificInstructionQuery.html';
import controller from './specificInstructionQuery.controller';

let specificInstructionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificInstructionQueryComponent;