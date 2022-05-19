// LINT_TAG 5C288F6C2A3E70FA6FF80D12980FBE33BCC3EDF9D0E112CCBF08D1A39E0985B1
'use strict';

import template from './factoryToDispositionRelationQuery.html-modified.js';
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