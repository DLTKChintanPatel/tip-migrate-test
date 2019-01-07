// LINT_TAG 35F036BADC260CED5B79ABDAF6E54A0CD636CD05EFA79DF46C8346D16E2C086D
'use strict';
import template from './tmPersonnelTypeQuery.html!text';
import controller from './tmPersonnelTypeQuery.controller';

let tmPersonnelTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeQueryComponent;
