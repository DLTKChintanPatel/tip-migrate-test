// LINT_TAG A9242F363024A085C5A4FBD1B0989FE8EB9E2A967EE1369AA2E36128782C4C2F
'use strict';

import template from './acSecurityGroupList.html!text';
import controller from './acSecurityGroupList.controller';

let acSecurityGroupListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupListComponent;