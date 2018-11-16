// LINT_TAG F57E245E28814717AE3108587F6AA3F7FC4C9B7D871A60DF11FF76D862B3721B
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