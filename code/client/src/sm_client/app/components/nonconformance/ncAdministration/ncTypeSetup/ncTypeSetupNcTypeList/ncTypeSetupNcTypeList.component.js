'use strict';

import template from './ncTypeSetupNcTypeList.html-modified.js';
import controller from './ncTypeSetupNcTypeList.controller';

let ncTypeSetupNcTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupNcTypeListComponent;