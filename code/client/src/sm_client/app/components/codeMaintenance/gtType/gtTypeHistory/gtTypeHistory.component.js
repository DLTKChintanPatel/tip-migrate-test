'use strict';

import template from './gtTypeHistory.html-modified.js';
import controller from './gtTypeHistory.controller';

let gtTypeSetupHistoryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeSetupHistoryComponent;