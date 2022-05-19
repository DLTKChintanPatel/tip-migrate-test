// LINT_TAG E6342C3699D7A1F8AD3E9FBA2B1BBC59D4EA5FCAB1FE5260B89A3367CEED3763
'use strict';
import template from './workOrderType.html-modified.js';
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