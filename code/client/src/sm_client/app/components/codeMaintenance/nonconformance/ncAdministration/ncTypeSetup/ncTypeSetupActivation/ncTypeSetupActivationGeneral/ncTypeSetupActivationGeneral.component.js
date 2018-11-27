// LINT_TAG 706F0CA607FAE6ABDEC7E66DAA729A9570383CC05C42ADF6C33133F5DDDF0EF3
'use strict';

import template from './ncTypeSetupActivationGeneral.html!text';
import controller from './ncTypeSetupActivationGeneral.controller';

let ncTypeSetupActivationGeneralComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupActivationGeneralComponent;