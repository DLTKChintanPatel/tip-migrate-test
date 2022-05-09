'use strict';

import template from './ncTypeSetupHistory.html';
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