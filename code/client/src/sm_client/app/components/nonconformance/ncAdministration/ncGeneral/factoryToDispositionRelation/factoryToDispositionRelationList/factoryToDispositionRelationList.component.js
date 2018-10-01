// LINT_TAG D5D897D3C4E73E27C21F4E2AD2DBA7E472026A0B07C28D7A51C60026DFF10CEC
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