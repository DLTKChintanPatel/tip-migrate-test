// LINT_TAG 21D0A63D9E76E026B17EE3524B3F7C3D1AB0C21D2FE56E11C9C1D1E815C58D83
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