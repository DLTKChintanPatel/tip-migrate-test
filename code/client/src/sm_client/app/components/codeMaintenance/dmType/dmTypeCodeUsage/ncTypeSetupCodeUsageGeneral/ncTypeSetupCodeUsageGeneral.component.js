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