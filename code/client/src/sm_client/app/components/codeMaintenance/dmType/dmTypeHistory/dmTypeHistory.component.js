'use strict';

import template from './dmTypeHistory.html-modified.js';
import controller from './dmTypeHistory.controller';

let ncTypeSetupHistoryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupHistoryComponent;