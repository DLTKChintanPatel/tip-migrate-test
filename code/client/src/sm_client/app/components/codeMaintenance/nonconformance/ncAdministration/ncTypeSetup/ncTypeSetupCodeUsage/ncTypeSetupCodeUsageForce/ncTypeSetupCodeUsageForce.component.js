// LINT_TAG 481C03248999ECDEA2E845E6348C3BC5269FFDADFC1C0D68CE9991D24903C9B
'use strict';

import template from './ncTypeSetupCodeUsageForce.html!text';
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