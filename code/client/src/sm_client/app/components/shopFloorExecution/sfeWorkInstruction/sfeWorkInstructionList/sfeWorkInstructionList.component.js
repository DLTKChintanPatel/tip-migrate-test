'use strict';
import template from './sfeWorkInstructionList.html!text';
import controller from './sfeWorkInstructionList.controller';

let sfeWorkInstructionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionListComponent;