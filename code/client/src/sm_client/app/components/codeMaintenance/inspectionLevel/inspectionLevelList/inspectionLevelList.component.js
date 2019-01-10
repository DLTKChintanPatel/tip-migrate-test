// LINT_TAG 45BC545CCCB7C4E2C11291D099F7BD35013C68950FC63AB2364C17A1885AA64F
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
