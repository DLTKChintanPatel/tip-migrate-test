// LINT_TAG BC76D99EA8C545E833CFF0091ED626F37A3D8F5382F4E2223DD066866E03CEA1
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
