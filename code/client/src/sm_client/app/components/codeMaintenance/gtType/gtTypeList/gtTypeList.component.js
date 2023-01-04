'use strict';

import template from './gtTypeList.html-modified.js';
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