// LINT_TAG BF357CA316E705B15EC2B2327A5449C320EBF5145AA2588B31EB93C011598C1D
'use strict';
import template from './voidRevisionReassignment.html-modified.js';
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