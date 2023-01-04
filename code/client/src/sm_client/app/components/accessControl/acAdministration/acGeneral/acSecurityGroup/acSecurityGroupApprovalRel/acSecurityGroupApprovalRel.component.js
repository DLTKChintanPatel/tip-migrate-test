// LINT_TAG E44DAB9AC9E0EA324838DECECD938EE8565D2BCB8E381BEBDA8884BDCBFAACF6
'use strict';

import template from './acSecurityGroupApprovalRel.html-modified.js';
import controller from './acSecurityGroupApprovalRel.controller';

let acSecurityGroupApprovalRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupApprovalRelComponent;