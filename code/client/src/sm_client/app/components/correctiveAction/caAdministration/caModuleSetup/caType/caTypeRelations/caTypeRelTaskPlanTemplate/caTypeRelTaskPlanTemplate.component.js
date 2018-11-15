// LINT_TAG 7A8AB17CA4D913B5C4C98732B8561E1E40914A9BB11372030E6770DC19990EEC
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