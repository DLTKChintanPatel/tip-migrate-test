// LINT_TAG 23E5053CBF89EC51F2A3EB70F2C79AC589CA8AF95A2F330004D86D91C9FDDBE0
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