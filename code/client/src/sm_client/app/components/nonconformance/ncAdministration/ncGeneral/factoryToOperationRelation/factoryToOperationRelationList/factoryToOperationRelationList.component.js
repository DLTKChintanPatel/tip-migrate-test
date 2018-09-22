// LINT_TAG 594419A01120438D86A4995E3E6031D21642D1B93449F3D6C14A016616161D06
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