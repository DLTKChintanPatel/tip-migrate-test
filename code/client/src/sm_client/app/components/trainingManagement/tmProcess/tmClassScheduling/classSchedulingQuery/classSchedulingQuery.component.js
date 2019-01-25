// LINT_TAG 9DD19E9398CC1FEFE04422378BB1803960CDD826EEE6BF195502CDC242B110B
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
