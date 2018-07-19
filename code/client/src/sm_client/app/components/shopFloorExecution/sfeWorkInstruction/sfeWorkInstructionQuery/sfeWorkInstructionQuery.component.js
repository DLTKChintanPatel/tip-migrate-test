'use strict';
import template from './sfeWorkInstructionQuery.html!text';
import controller from './sfeWorkInstructionQuery.controller';

let sfeWorkInstructionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionQueryComponent;