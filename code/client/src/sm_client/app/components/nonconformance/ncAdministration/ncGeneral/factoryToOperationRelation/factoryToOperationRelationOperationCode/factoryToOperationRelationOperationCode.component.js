// LINT_TAG A49E3008AF0FAB4AB5CBC3413767BCC2F8DCC3EA5F11DA6918B79295F21AF8CF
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