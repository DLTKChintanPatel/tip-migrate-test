// LINT_TAG D682555F2C6E160C8DA45FCB26BF226CE97B2B8845B90AA1187BBD18EDDE7C1D
'use strict';
import template from './workOrderTypeQuery.html!text';
import controller from './workOrderTypeQuery.controller';

let workOrderTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeQueryComponent;
