// LINT_TAG E0E6702E3E93A6CD5BB70CC8AC95261E61DA4DFB39CBB533843D85CD91704C76
'use strict';

import template from './titleOccupationList.html!text';
import controller from './titleOccupationList.controller';

let titleOccupationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationListComponent;
