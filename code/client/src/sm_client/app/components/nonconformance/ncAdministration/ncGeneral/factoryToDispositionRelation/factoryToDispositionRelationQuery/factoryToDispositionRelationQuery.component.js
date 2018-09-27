// LINT_TAG F229B86CCA02B9747633E5639D9D870912E650F251380F0E0A386A4E827E34DF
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