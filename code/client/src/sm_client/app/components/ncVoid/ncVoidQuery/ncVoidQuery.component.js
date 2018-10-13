'use strict';

import template from './ncVoidQuery.html!text';
import controller from './ncVoidQuery.controller';

let ncVoidQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncVoidQueryComponent;