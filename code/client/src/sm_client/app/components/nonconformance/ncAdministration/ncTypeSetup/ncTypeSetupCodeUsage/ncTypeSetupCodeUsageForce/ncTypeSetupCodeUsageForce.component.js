'use strict';

import template from './ncTypeSetupCodeUsageForce.html-modified.js';
import controller from './ncTypeSetupCodeUsageForce.controller';

let ncTypeSetupCodeUsageForceComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCodeUsageForceComponent;