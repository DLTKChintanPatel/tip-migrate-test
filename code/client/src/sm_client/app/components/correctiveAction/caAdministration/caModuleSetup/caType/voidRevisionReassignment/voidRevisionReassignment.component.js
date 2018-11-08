// LINT_TAG C717021A41506D9A793EC85BF9C32DF7515E6359CD6E6CFFA05FE7466CBEC320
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