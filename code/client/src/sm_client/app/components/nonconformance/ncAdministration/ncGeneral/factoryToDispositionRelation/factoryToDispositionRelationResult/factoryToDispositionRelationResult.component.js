// LINT_TAG CBFE922E57479EDD28906C3027278622B1F1FCB766EBF5A7C2658541FEFC159E
'use strict';

import template from './factoryToDispositionRelationResult.html!text';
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