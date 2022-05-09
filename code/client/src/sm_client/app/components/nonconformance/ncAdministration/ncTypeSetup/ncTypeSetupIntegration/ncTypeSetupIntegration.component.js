'use strict';

import template from './ncTypeSetupIntegration.html';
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