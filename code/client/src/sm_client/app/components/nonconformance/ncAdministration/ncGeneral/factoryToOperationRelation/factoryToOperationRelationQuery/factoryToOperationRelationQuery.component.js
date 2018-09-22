// LINT_TAG AD4BD6FACE7D4921CC53C390888D7A7BE9B58E2F10DF0C9D94320872B344EBEA
'use strict';

import template from './factoryToOperationRelationQuery.html!text';
import controller from './factoryToOperationRelationQuery.controller';

let factoryToOperationRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToOperationRelationQueryComponent;