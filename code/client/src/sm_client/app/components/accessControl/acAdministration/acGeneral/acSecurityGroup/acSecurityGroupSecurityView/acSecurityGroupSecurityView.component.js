// LINT_TAG 8CEE7EA66577C78F0851365F8688BB55182CA834EBF75FAD0E794E43382AD71F
'use strict';

import template from './acSecurityGroupSecurityView.html!text';
import controller from './acSecurityGroupSecurityView.controller';

let acSecurityGroupSecurityViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupSecurityViewComponent;