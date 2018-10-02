// LINT_TAG 425D8BC2B96280B9D9E157EA38AD90508D43C46A4755A3A521DB96F45198D3FB
'use strict';
import template from './workOrderTypeFormView.html!text';
import controller from './workOrderTypeFormView.controller';

let workOrderTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeFormViewComponent;
