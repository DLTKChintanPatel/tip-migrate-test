// LINT_TAG 1CE27CAC8DD499F3D039EBE6619BBFBC426F5D17743E7AE3C8EA97674FBAF53E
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