// LINT_TAG 457DB50815B03DC78277E24FBF52EDB3CF13357A6D9C93F964E4042328381A50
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
