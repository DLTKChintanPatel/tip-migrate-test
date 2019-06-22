'use strict';

import template from './specificInstructionList.html!text';
import controller from './specificInstructionList.controller';

let specificInstructionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificInstructionListComponent;