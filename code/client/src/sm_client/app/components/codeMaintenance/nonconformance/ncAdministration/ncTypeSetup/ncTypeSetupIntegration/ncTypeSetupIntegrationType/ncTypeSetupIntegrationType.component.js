// LINT_TAG 39D6D2ADD045FD4FFE7F42EAD931D1218E4A54B781D570428AD07962ADF7D68
'use strict';

import template from './ncTypeSetupIntegrationType.html!text';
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