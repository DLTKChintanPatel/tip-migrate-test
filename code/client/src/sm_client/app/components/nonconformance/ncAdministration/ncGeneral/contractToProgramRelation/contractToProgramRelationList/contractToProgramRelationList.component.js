// LINT_TAG 95B67464BF5F0CCFD487225035499ACEBFED5F4B60AADCE2318181F90672B312
'use strict';

import template from './contractToProgramRelationList.html!text';
import controller from './contractToProgramRelationList.controller';

let contractToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationListComponent;