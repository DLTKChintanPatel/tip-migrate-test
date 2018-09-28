// LINT_TAG 559A75BF7BF9C97797C3EAD7111FE3ED3489D59040988E21A1CAFC2610B89ED9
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