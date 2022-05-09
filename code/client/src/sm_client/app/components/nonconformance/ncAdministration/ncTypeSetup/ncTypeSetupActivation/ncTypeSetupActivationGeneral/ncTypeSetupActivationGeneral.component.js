'use strict';

import template from './ncTypeSetupActivationGeneral.html';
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