// LINT_TAG 1A4BC2A8F5C1828AFA43B294227435624FE9F8CA84DAD5CD55E1B0B71493EBC6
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