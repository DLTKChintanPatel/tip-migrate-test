// LINT_TAG 1973EDF3EE3278C14B68E9603CE4972A8E40C8A2015127F8B24EBED5116F8355
'use strict';

import template from './tmScheduling.html!text';
import controller from './tmScheduling.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;
