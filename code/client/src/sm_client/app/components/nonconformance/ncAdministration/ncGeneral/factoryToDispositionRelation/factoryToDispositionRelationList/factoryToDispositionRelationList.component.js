// LINT_TAG 1B29216F1A8B7E604990BBFD55BBCCFB3A2668F016C5AD17261BEAE7929604D8
'use strict';

import template from './factoryToDispositionRelationList.html!text';
import controller from './factoryToDispositionRelationList.controller';

let factoryToDispositionRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationListComponent;