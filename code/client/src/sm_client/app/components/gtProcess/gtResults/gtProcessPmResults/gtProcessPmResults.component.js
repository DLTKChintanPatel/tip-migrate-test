// LINT_TAG DE8D390DD2946959C3FE3BB6DE933E9005531AD520020E05FAFB662F69171023
'use strict';
import template from './gtProcessPmResults.html!text';
import controller from './gtProcessPmResults.controller';

let gtProcessPmResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessPmResultsComponent;
