// LINT_TAG BD63C525231A5FC6A666171DEDA40CE2BB3DEEBF2D11FB88B48E83828904FEA0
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
