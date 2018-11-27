// LINT_TAG C4CC7BD46CD710AED2FF8D1A6BD7013DC6F73EB590598211A029E02EC2903D91
'use strict';
import template from './riPriorityByInspectionQuery.html!text';
import controller from './riPriorityByInspectionQuery.controller';

let riPriorityByInspectionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionQueryComponent;
