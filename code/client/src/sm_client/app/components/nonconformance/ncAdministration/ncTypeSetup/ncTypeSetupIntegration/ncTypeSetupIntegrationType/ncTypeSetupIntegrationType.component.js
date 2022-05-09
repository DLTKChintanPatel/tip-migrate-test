'use strict';

import template from './ncTypeSetupIntegrationType.html';
import controller from './ncTypeSetupIntegrationType.controller';

let ncTypeSetupIntegrationTypeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupIntegrationTypeComponent;