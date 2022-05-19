// LINT_TAG 692D088FA7A17FA06AB217E1AAB6B066EAC1068A24469FFEF5D0BB8E306DF5D5
'use strict';

import template from './factoryToOperationRelationQuery.html-modified.js';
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