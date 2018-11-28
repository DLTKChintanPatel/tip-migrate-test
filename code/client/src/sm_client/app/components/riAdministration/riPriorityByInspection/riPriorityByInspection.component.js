// LINT_TAG 2FBF556E4323DDB13EB51AF734AD456DDA626D4D100AE7644D2CA96161A5ECF9
'use strict';
import template from './riPriorityByInspection.html!text';
import controller from './riPriorityByInspectionState.controller';

let riPriorityByInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionComponent;
