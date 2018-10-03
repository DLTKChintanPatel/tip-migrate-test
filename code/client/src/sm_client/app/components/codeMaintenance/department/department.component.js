// LINT_TAG 6E94D5BAC2C14E8F62CAEB6E73DD2EB10FED4A71C2FCEDD5F4249A77D21B1F42
'use strict';
import template from './department.html!text';
import controller from './departmentState.controller';

let departmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentComponent;