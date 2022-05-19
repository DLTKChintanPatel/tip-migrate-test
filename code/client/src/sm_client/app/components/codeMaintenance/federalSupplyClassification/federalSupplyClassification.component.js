// LINT_TAG 32872BE75C0286ABCE01B0E2B6C5968F17E7AF763BA6E69D179F5AE463C4CE00
'use strict';
import template from './federalSupplyClassification.html-modified.js';
import controller from './federalSupplyClassification.controller';

let federalSupplyClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyClassificationComponent;
