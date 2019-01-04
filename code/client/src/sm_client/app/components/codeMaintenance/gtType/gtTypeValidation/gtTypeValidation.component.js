'use strict';

import template from './gtTypeValidation.html!text';
import controller from './gtTypeValidation.controller';

let gtTypeValidationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeValidationComponent;