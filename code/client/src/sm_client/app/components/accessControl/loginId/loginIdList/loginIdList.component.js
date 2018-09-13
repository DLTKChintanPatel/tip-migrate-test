// LINT_TAG 70D7E0F1B23E0DC66407D10C161267AC1C185B5D58587CB5665E2D8DCEA64A76
'use strict';
import template from './loginIdList.html!text';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;
