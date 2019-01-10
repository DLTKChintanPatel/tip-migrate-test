// LINT_TAG E3C80E810722BA73FE0FEFEA2F146ABBCB14F57751B56213F0F8023B25A22862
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
