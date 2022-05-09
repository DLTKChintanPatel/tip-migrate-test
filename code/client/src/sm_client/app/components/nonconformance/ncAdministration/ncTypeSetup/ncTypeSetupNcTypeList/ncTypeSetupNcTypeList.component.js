'use strict';

import template from './ncTypeSetupNcTypeList.html';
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