// LINT_TAG 7B5CC7A5000156BB8313ACB8697C28E9935411B9660F505AD9625104CD91A6AF
'use strict';
import template from './inspectionLevelList.html!text';
import controller from './inspectionLevelList.controller';

let inspectionLevelListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelListComponent;
