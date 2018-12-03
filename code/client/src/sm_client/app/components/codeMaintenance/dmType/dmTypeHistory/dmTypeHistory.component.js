'use strict';

import template from './dmTypeHistory.html!text';
import controller from './dmTypeHistory.controller';

let dmTypeHistoryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeHistoryComponent;