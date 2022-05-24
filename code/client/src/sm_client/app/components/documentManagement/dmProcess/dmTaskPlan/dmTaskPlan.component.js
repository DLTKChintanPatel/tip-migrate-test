// LINT_TAG 826B0869BF7653C4C38F8EAF79488735357EE27258BEFBE82FB6D9A02D3DBC7B
'use strict';
import template from './dmTaskPlan.html-modified.js';
import controller from './dmTaskPlan.controller';

let dmTaskPlanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskPlanComponent;
