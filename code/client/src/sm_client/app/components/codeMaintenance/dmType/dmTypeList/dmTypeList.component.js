'use strict';

import template from './dmTypeList.html';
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