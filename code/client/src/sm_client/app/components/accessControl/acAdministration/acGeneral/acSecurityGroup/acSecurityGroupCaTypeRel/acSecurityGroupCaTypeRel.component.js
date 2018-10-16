// LINT_TAG C9713A3205107471D28360DCC3B2DBB66151ECE0B3A18B13AFB2827A74D3E5C6
'use strict';

import template from './acSecurityGroupCaTypeRel.html!text';
import controller from './acSecurityGroupCaTypeRel.controller';

let acSecurityGroupCaTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupCaTypeRelComponent;