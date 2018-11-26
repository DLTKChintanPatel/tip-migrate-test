// LINT_TAG DD00CB9845CB970B1A04C790C42184DC2E111AC34297EDD67F3551176CC37DE7
'use strict';
import template from './riPriorityByProjectFormView.html!text';
import controller from './riPriorityByProjectFormView.controller';

let riPriorityByProjectFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectFormViewComponent;
