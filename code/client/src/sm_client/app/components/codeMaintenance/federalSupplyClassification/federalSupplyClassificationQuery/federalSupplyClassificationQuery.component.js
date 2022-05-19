// LINT_TAG BA3D879EBF4F3B0019A41DD644776121C7DE418C6AB20ACFE2B1C7C121388EFE
'use strict';
import template from './federalSupplyClassificationQuery.html-modified.js';
import controller from './federalSupplyClassificationQuery.controller';

let federalSupplyClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyClassificationQueryComponent;
