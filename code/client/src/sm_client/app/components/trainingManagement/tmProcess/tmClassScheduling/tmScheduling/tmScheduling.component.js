// LINT_TAG 35BAFFE443D6B76FA37EAF19FA2026C6AFADF124ED7BF4E404A566A9B3B43F76
'use strict';

import template from './tmScheduling.html!text';
import controller from './tmScheduling.controller';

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
