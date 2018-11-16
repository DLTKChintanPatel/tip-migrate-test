// LINT_TAG 4BE513C603E6767839A08E90275DA731338C1406F6B022FFFC7674898EFCC46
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