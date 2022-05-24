// LINT_TAG D043EF30617B0055D099A7670374DC4794EC20FB50E64E1039CAE5E1BB394ACA
'use strict';
import template from './federalSupplyCodeList.html-modified.js';
import controller from './federalSupplyCodeList.controller';

let federalSupplyCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyCodeListComponent;
