// LINT_TAG E852CB2F7B2E2B18A1ED4CEA682C947635792B71FD593277C2912084C09AB035
'use strict';
import template from './warehouseFormView.html!text';
import controller from './warehouseFormView.controller';

let warehouseFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default warehouseFormViewComponent;
