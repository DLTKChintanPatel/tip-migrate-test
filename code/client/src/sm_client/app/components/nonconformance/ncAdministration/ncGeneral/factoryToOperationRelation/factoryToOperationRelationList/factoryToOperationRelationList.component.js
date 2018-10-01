// LINT_TAG 3D89729C1952BEBD398C43CE2E016142AAD91BD0297698BE74F7A295A7CEE585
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