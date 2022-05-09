'use strict';

import template from './ncTypeSetupActivationAutoAssign.html';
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