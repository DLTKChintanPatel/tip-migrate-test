// LINT_TAG 17AB539EA7B842AAE6311A5563357A9394C64B833D9F097B38E7941932A2C3A6
'use strict';

import template from './factoryToDispositionRelationQuery.html!text';
import controller from './factoryToDispositionRelationQuery.controller';

let factoryToDispositionRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationQueryComponent;