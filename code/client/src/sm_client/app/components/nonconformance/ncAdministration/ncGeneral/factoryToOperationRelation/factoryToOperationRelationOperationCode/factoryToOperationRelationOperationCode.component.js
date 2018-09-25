// LINT_TAG 16932FF58417359DC98C17FB43894B33CF483256E3A007F865C3CA7F14460260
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