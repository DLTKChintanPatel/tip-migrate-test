'use strict';

import template from './ncTypeSetupValidation.html-modified.js';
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