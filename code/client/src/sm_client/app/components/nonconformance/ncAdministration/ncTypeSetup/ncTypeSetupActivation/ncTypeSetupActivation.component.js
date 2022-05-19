'use strict';

import template from './ncTypeSetupActivation.html-modified.js';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupActivationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupActivationComponent;