// LINT_TAG A11892969FE472A5E42C1AB9AF47C9B0208B3F9E02D0AF25512E1B569139AA88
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