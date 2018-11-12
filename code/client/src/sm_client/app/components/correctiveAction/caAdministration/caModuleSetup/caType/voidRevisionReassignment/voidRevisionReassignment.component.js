// LINT_TAG C7AF643F03D266DC11B88B7AD4B0006E5A376FD18E231209203A629B3EB0695A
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