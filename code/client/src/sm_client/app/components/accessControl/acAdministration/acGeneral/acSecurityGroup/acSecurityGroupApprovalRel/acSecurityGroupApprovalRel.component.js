// LINT_TAG 8EA9D0B742C0A7E5ADDE0D3C192C5822ED1A1EB0A6DADFAB7B2FC7383F778B8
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