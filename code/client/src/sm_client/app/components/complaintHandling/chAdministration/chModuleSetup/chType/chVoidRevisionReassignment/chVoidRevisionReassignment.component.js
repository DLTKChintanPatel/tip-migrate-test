// LINT_TAG ED0117649C3E2A2903B734661D9EA0CC5581B08A3EE28ADDCF29330E80682F60
'use strict';
import template from './chVoidRevisionReassignment.html-modified.js';
import controller from './chVoidRevisionReassignment.controller';

let chVoidRevisionReassignmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidRevisionReassignmentComponent;