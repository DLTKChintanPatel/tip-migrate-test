// LINT_TAG 4A9BBBA9A31BF93730847F8F2D90F7F580F61399F4B0A8E3DB205913DDB723E0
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