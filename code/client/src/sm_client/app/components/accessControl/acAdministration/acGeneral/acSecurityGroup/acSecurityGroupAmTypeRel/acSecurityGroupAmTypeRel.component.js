// LINT_TAG C9661ECAE887CFB95BB44A8209B753C33DC271DA3E141001132CC16F8B897657
'use strict';

import template from './acSecurityGroupAmTypeRel.html-modified.js';
import controller from './acSecurityGroupAmTypeRel.controller';

let acSecurityGroupAmTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupAmTypeRelComponent;