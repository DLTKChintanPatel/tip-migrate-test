// LINT_TAG 29C39CDF061461F8D9D705115B0AF9CA3DBEC7A732CE5216F75B398C1AB4E728
'use strict';

import template from './factoryToOperationRelationList.html-modified.js';
import controller from './factoryToOperationRelationList.controller';

let factoryToOperationRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToOperationRelationListComponent;