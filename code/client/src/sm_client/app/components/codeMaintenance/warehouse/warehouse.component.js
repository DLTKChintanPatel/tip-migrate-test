// LINT_TAG 9723D25D4660F32C13E6D9228ACB64CF025FEAB3C2AE29534614A3D573D8C033
'use strict';
import template from './warehouse.html!text';
import controller from './warehouseState.controller';

let warehouseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default warehouseComponent;