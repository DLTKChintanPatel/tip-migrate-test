// LINT_TAG 6EEA91C5801CC5AA4963D73F1AB99E16628994DA83E2DF37CE6E0FDB511EE2AA
'use strict';
import template from './chProductComplaint.html!text';
import controller from './chProductComplaint.controller';

let chProductComplaintComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProductComplaintComponent;