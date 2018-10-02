// LINT_TAG 931C7D4175CDC2CC5C449E595476AEB2D3148BBE3893AFAA966658FAF0E5AF71
'use strict';
import template from './workOrderType.html!text';
import controller from './workOrderType.controller';

let workOrderTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeComponent;