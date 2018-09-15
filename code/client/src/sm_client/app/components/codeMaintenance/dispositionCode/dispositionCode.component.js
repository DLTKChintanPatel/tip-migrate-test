// LINT_TAG 6148130E2404BF8078DAE73793C3FB98CE896AD08A2B154C48EFEFA083D3B64
'use strict';
import template from './dispositionCode.html!text';
import controller from './dispositionCode.controller';

let dispositionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeComponent;