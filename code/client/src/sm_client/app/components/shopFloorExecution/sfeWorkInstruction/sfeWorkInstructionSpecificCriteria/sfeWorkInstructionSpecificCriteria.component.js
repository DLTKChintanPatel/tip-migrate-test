'use strict';
import template from './sfeWorkInstructionSpecificCriteria.html!text';
import controller from './sfeWorkInstructionSpecificCriteria.controller';

let sfeWorkInstructionSpecificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionSpecificCriteriaComponent;