// LINT_TAG 9F4B56BDFB2AD39CD40404943ED26CB02BC47368C4762F8F582B4F76AE9D80A5
'use strict';

import template from './ncTypeSetupIntegrationModule.html!text';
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