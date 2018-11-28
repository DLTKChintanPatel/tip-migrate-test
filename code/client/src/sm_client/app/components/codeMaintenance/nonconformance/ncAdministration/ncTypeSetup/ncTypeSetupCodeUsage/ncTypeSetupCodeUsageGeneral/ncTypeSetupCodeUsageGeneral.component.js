// LINT_TAG 73D37BD7146B78A0D21449E8E181DA833BA630FFBB6E7A208F42ADDE810C8D8E
'use strict';

import template from './ncTypeSetupCodeUsageGeneral.html!text';
import controller from './ncTypeSetupCodeUsageGeneral.controller';

let ncTypeSetupCodeUsageGeneralComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCodeUsageGeneralComponent;