// LINT_TAG 6935BC2F6105D8259E9863F60C42D8CC59FA12E6DEA9FD020D0B0480F55D839
'use strict';
import template from './riMaintainLocByInspectionQuery.html!text';
import controller from './riMaintainLocByInspectionQuery.controller';

let riMaintainLocByInspectionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintainLocByInspectionQueryComponent;
