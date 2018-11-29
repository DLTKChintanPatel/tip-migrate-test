// LINT_TAG ACF3C553B2479B4F66591014478CA1CDC2835F9C018DD4A4AFCBDF3BDA1DA9F4
'use strict';
import template from './riMaintainLocByInspectionList.html!text';
import controller from './riMaintainLocByInspectionList.controller';

let riMaintainLocByInspectionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintainLocByInspectionListComponent;
