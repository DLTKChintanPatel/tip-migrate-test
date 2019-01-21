// LINT_TAG ED92BCA20271395B729880E822E1B298A5986E7DDABEA63884ED84B1B0B95964
'use strict';
import template from './tmClass.html!text';
import controller from './tmClass.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;
