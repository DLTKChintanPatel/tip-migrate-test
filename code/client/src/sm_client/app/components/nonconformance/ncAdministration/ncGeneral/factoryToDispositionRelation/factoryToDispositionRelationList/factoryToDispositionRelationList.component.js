// LINT_TAG 43EE2881B396D900FB1F8E665C7D350FB2797B465CA547C7F55C90803A70C86E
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