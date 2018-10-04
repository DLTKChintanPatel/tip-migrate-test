// LINT_TAG 98C49638B84E616DDCFBCDCCB71D0FD04DDEEEB55C7E80FF5095DB6ECFE802E0
'use strict';
import template from './taskCodeFormView.html!text';
import controller from './taskCodeFormView.controller';

let taskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeFormViewComponent;
