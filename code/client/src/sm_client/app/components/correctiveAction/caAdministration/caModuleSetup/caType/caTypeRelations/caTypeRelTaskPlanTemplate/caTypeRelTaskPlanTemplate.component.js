// LINT_TAG 88EFBD5E558A2AEC9E5A61DEA25FC5BF8237CD973BA2CAB3FA9EFDEAD29D3259
'use strict';
import template from './caTypeRelTaskPlanTemplate.html-modified.js';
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