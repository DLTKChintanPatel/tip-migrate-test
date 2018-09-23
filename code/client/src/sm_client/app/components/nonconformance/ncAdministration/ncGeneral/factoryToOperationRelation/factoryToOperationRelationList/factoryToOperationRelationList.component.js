// LINT_TAG EF8E070E9BDF50BCE02195AA349566810540B7B368073B50C6F838AA15DBF058
'use strict';

import template from './factoryToOperationRelationList.html!text';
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