// LINT_TAG 5D267E7BAA779C1B19E071CA4FCC4F48D1CCD65EF26A076399FE0A4F5E5AD0D4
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