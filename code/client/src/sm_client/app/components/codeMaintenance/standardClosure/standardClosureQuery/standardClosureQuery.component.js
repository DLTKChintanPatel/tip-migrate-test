// LINT_TAG 1E225B0D459A71455E2C271096059B5D9989B562675D55A0656B8B951B15398F
'use strict';
import template from './standardClosureQuery.html!text';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;
