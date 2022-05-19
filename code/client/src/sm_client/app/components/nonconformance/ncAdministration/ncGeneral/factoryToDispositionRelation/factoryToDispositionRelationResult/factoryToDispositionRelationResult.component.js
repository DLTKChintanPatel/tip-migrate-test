// LINT_TAG 93722D486DB802756629BD65CE71BA24977B2E7A1EEACFEA2CB330B014D5E4EE
'use strict';

import template from './factoryToDispositionRelationResult.html-modified.js';
import controller from './factoryToDispositionRelationResult.controller';

let factoryToDispositionRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationResultComponent;