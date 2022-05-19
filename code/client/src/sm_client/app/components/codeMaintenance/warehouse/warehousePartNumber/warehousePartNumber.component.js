// LINT_TAG 8C2603F86782BD44A6993955714E402EDACCE5336CC16EAAF770D84AF36D517F
'use strict';
import template from './warehousePartNumber.html-modified.js';
import controller from './warehousePartNumber.controller';

let warehousePartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default warehousePartNumberComponent;
