// LINT_TAG 65C7CC2C656B997ADEC5A09600AC4407EE74AAAF2C88E8ECC8B873C4926DDE39
'use strict';

import template from './factoryToOperationRelationQuery.html!text';
import controller from './factoryToOperationRelationQuery.controller';

let factoryToOperationRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToOperationRelationQueryComponent;