// LINT_TAG D2243C586757B8A0DCF5D4304B7F87ACDD38FBDF4CA20D3FB618F8457E688432
'use strict';

import template from './acSecurityGroupApprovalRel.html!text';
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