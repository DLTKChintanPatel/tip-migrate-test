// LINT_TAG 4060F9D244D3C6CA78A43DD7B8F8ABA46A455C990CF43AE4D09E8ED70D7E90DB
'use strict';
import template from './riMaintainLocByInspectionList.html-modified.js';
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
