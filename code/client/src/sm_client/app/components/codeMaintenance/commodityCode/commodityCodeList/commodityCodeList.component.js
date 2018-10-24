// LINT_TAG AB7FA8DCF98D2EF7BFCED70352D6E2BD398E0492AF9BF405D3D378CBB6AE312F
'use strict';
import template from './commodityCodeList.html!text';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;
