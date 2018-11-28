// LINT_TAG 1749A38B271D4F54CC33F05BD6967AEA52A97732CDAFB7AEF524BC8793C7BB1D
'use strict';

import template from './ncTypeSetupIntegration.html!text';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupIntegrationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupIntegrationComponent;