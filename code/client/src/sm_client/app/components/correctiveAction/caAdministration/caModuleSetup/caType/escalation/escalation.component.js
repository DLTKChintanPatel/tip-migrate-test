// LINT_TAG C3CA4CB380B757400535885A1EC771B0C7E5267712BC72E8732267A88FEB9F07
'use strict';
import template from './escalation.html!text';
import controller from './escalation.controller';

let escalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default escalationComponent;