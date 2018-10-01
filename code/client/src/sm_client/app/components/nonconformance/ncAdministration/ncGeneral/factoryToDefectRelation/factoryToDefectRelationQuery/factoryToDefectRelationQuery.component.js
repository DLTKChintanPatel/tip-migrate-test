// LINT_TAG 57793719A979BE68B1ABB409690E70D9FE5DAD0B0C98334FBEC6BBE1B1ECDAA1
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