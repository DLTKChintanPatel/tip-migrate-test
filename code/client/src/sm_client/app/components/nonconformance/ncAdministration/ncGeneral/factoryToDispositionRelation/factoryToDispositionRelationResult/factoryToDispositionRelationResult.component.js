// LINT_TAG 2D8C6DB629481596F3FAB3A0F9D7CC15739F68ABBE3B5B3D97D6528C317811C1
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