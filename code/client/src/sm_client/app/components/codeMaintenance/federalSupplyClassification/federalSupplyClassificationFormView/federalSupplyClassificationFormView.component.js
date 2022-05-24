// LINT_TAG 201B528E31A44E97E7A0434FE4BF7694BFFBB30FF8BA2D395D2A376C7D687690
'use strict';
import template from './federalSupplyClassificationFormView.html-modified.js';
import controller from './federalSupplyClassificationFormView.controller';

let federalSupplyClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyClassificationFormViewComponent;
