// LINT_TAG 85E43D465D149F5A2934537AAFCA503E254F914B5B1854BBB05F9E3FC521BC7A
'use strict';
import template from './criteria.html!text';
import controller from './criteria.controller';

let criteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaComponent;
