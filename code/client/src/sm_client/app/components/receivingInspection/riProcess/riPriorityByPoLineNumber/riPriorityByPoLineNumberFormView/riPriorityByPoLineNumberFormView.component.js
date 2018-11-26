// LINT_TAG 3682CEA6DE23B0072C43519C793F8E78E97DD5E8D27964AB6239CBF6929C77C8
'use strict';
import template from './riPriorityByPoLineNumberFormView.html!text';
import controller from './riPriorityByPoLineNumberFormView.controller';

let riPriorityByPoLineNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberFormViewComponent;
