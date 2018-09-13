// LINT_TAG 7F4AF6B8C4FD5A2E425FDBF88E34385128216B7BDD259D8DCC38FDDBAF2A70C7
'use strict';
import template from './correctiveActionCodeQuery.html!text';
import controller from './correctiveActionCodeQuery.controller';

let correctiveActionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeQueryComponent;
