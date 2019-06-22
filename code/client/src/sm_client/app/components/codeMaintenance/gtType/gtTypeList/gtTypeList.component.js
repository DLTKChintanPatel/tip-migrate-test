'use strict';

import template from './gtTypeList.html!text';
import controller from './gtTypeList.controller';

let gtTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeListComponent;