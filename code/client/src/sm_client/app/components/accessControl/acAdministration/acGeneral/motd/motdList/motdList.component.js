// LINT_TAG EE47EC424AABA32663186381A8F70E06B4A2337D3A320CBBB05B6022F485A69A
'use strict';

import template from './motdList.html!text';
import controller from './motdList.controller';

let motdListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default motdListComponent;