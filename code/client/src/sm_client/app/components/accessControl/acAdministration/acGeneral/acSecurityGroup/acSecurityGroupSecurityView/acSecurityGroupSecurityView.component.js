// LINT_TAG E0AA7C0D0E4E7683C841E2610E702E8D296C08314698CB34A6171E69C98A9E8A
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