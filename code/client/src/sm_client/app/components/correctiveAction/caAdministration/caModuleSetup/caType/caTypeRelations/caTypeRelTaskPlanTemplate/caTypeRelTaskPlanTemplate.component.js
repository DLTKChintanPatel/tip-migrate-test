// LINT_TAG DEEF5FEE99F6C6B18517E84AF5E8362201FB264D481394276D27EB202451036C
'use strict';
import template from './caTypeRelTaskPlanTemplate.html!text';
import controller from './caTypeRelTaskPlanTemplate.controller';

let caTypeRelTaskPlanTemplateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelTaskPlanTemplateComponent;