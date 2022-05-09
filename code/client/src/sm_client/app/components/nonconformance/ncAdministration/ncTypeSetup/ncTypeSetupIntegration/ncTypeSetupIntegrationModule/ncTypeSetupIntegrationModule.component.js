'use strict';

import template from './ncTypeSetupIntegrationModule.html';
import controller from './ncTypeSetupIntegrationModule.controller';

let ncTypeSetupIntegrationModuleComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupIntegrationModuleComponent;