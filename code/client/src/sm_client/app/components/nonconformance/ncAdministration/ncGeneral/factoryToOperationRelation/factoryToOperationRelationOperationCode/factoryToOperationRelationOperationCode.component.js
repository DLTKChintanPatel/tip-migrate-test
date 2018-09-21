// LINT_TAG C440E9C892A5AB4A1C4A94D2733A0C8B3043331D5B590F62AB7B68E194791225
'use strict';

import template from './factoryToOperationRelationOperationCode.html!text';
import controller from './factoryToOperationRelationOperationCode.controller';

let factoryToOperationRelationOperationCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToOperationRelationOperationCodeComponent;