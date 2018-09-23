// LINT_TAG AAEBA7C68953A67EDF805DD46A3FE7BF9E5FE9117FF417563AFEE1E62C9EF677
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