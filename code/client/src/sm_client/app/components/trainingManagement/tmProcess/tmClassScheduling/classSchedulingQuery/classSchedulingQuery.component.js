// LINT_TAG 3E476B8C13F969F00BD5D345415567E94661E6615A42282C7264C4D239795884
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
