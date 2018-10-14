'use strict';

import template from './ncVoidList.html!text';
import controller from './ncVoidList.controller';

let ncVoidListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncVoidListComponent;