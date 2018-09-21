// LINT_TAG 6D3A2DF6052C92244AD318DC145704AF2673B58F6D5F6FF96C812814D5F2294A
'use strict';

import template from './factoryToDefectRelationQuery.html!text';
import controller from './factoryToDefectRelationQuery.controller';

let factoryToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationQueryComponent;