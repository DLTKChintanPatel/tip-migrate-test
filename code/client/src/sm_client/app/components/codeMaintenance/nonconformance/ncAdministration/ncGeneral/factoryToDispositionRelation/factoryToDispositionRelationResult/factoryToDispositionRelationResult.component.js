// LINT_TAG D7AC8BBCBFE53F85242D08154696938CDA1DCFFD9BD3CCACED9384D58B4477E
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