// LINT_TAG 3B0BF09434E34E7EE6FC559AE0278FD1BD55E6A6BA61D11FDDBB1447163A44CA
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;
