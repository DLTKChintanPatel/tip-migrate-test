// LINT_TAG 916EB69DFA3649A9CF9FD1D2458A65724B72E03EDE15D4C7FAA6D185612B9A2D
'use strict';
import template from './dispositionCodeQuery.html!text';
import controller from './dispositionCodeQuery.controller';

let dispositionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeQueryComponent;
