// LINT_TAG 37E429DA1E121F42D6787AB3861B73DBBE566F734CA0DB3AB3576E8FE03132A6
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