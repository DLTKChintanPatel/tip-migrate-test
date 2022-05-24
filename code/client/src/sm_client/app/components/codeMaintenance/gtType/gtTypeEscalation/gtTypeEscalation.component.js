'use strict';

import template from './gtTypeEscalation.html-modified.js';
import controller from './gtTypeEscalation.controller';

let gtTypeEscalationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeEscalationComponent;