'use strict';

import template from './ncTypeSetupActivationAutoAssign.html-modified.js';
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