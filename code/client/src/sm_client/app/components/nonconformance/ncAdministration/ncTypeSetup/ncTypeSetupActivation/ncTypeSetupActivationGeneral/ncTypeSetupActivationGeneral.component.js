'use strict';

import template from './ncTypeSetupActivationGeneral.html-modified.js';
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