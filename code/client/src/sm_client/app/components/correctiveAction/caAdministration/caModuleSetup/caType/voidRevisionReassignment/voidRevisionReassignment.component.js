// LINT_TAG 4C2914ACFB72AD41DE7B82C9FF53E2B4D1526C03F6B68EC5A3ACD80477C20240
'use strict';
import template from './voidRevisionReassignment.html!text';
import controller from './voidRevisionReassignment.controller';

let voidRevisionReassignmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default voidRevisionReassignmentComponent;