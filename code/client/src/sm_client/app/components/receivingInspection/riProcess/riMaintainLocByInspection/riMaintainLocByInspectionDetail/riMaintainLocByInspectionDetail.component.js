// LINT_TAG F4A402328F7A40B276C596247FD54B40C421B706D42F6988BD85FEF93D24B01C
'use strict';
import template from './riMaintainLocByInspectionDetail.html-modified.js';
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
