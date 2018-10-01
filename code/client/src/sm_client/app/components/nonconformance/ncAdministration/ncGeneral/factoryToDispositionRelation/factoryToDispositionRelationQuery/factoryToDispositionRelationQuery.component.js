// LINT_TAG AD588230B664A31E7B8D5A71D1A821DF3433F81B87E5A438FB16158CD1AE900E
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