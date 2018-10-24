// LINT_TAG 9AA6790AD49D87080DAEA5FC1D7BCEDEE895AECF417FE92F0C7BAE416BEA56F
'use strict';
import template from './locationCodeList.html!text';
import controller from './locationCodeList.controller';

let locationCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeListComponent;
