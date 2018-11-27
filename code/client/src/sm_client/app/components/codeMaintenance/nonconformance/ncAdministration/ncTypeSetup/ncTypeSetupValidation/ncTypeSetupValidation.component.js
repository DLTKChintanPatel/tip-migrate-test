// LINT_TAG 83E5897D59A57C0BCEA77A015E2B8002B72F3F85F4EE5ABB3847537FC40D0592
'use strict';

import template from './ncTypeSetupValidation.html!text';
import controller from './ncTypeSetupValidation.controller';

let ncTypeSetupValidationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupValidationComponent;