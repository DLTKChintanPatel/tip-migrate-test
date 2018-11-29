// LINT_TAG B611AE55DA49045E08E7C7584B0FEF6F3B9E9B18058289C19E9601352F9851C1
'use strict';
import template from './riMaintainLocByInspectionDetail.html!text';
import controller from './riMaintainLocByInspectionDetail.controller';

let riMaintainLocByInspectionDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintainLocByInspectionDetailComponent;
