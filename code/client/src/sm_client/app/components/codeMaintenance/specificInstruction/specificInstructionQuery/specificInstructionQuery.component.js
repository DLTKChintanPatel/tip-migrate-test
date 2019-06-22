'use strict';

import template from './specificInstructionQuery.html!text';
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