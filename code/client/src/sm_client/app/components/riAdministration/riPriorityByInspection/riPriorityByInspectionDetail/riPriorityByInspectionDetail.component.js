// LINT_TAG D6613F3564D1864B7F5E6E2BF7C4D1D06B970065CAFFDD7FBB5A62A1A3207510
'use strict';
import template from './riPriorityByInspectionDetail.html!text';
import controller from './riPriorityByInspectionDetail.controller';

let riPriorityByInspectionDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionDetailComponent;
