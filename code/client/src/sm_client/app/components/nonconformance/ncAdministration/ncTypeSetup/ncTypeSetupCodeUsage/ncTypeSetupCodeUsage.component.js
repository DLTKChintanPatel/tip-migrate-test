'use strict';

import template from './ncTypeSetupCodeUsage.html!text';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupIntegrationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupIntegrationComponent;