// LINT_TAG 6274EBEED8F20E2679FE743F8AFFBE44F8F9FF2568C0A9EA9A05FA0672B43788
'use strict';
import template from './defectLocationList.html!text';
import controller from './defectLocationList.controller';

let defectLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationListComponent;
