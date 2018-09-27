// LINT_TAG 4AD6BB8A59E326A5A262A0077517AAFC0CDDE4D8AC8FEA2719026E7C1ECE507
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