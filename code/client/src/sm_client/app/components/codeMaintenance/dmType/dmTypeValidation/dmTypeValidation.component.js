'use strict';

import template from './dmTypeValidation.html-modified.js';
import controller from './dmTypeValidation.controller';

let dmTypeValidationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeValidationComponent;