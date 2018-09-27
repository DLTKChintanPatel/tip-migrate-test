// LINT_TAG 58D3914ABABF42D96921D1BFF27B561094D1F24699919FFCE7634C6BB8522C1F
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