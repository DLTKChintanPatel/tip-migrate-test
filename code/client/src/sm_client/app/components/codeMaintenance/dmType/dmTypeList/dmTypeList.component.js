'use strict';

import template from './dmTypeList.html-modified.js';
import controller from './dmTypeList.controller';

let dmTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeListComponent;