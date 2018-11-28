// LINT_TAG 1043AE1BE980DE32AA117A31D76E0B205F03A18A94751B3F754CD9AC2E963F08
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