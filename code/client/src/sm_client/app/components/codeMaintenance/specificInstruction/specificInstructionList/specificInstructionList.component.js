'use strict';

import template from './specificInstructionList.html-modified.js';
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