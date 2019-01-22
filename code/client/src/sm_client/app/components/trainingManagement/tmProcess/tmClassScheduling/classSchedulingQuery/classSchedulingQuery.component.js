// LINT_TAG AEF05704E0FAB2F58C38E264E65AADC3894C8EDDDB0AD0328474974092CA3989
'use strict';
import template from './classSchedulingQuery.html!text';
import controller from './classSchedulingQuery.controller';

let classSchedulingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingQueryComponent;
