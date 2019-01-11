// LINT_TAG B00F4F46DA47F5E864B79B9D0617963210535AD15C55C519BFA624B5D71FD0C9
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
