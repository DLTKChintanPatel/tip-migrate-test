// LINT_TAG 46E7B538041BF665BFEFC38B90035A23F9C71831C751D5420D77C74224F8521C
'use strict';
import template from './tmClassScheduling.html!text';
import controller from './tmClassSchedulingState.controller';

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
