// LINT_TAG D8BFB6E91FD2C5BBE28ACD6239E9E9811AE6B1BB8F09FF4950435780B6695015
'use strict';

import template from './ncTypeSetupActivationAutoAssign.html!text';
import controller from './ncTypeSetupActivationAutoAssign.controller';

let ncTypeSetupActivationAutoAssignComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupActivationAutoAssignComponent;