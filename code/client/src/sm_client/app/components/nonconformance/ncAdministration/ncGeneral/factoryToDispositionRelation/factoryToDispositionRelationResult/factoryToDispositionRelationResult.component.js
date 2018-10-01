// LINT_TAG 76CFD5F31E3D706F701323868A9E1619CED07FD54ABD94FECA8009F3F47035B2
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