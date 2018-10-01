// LINT_TAG FD8C66075B3C53A7BC051EE5DFC3E625EC1FA9F0230162BB27B3F5959D67BA56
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