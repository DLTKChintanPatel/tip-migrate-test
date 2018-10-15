// LINT_TAG 66C02EE7BE4016C297D0FAED1810F652266B6A717629D684BB8AF9B95B2E4FE2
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