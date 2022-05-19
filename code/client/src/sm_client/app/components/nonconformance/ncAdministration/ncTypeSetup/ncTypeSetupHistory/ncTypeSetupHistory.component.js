'use strict';

import template from './ncTypeSetupHistory.html-modified.js';
import controller from './ncTypeSetupHistory.controller';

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