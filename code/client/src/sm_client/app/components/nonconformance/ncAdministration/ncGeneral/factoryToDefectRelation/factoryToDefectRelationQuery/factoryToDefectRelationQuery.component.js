// LINT_TAG 9B500A85995D61E65EE304070B99FA8FD7D9E46FB243B901E824BB933FBC9AF2
'use strict';

import template from './factoryToDefectRelationQuery.html!text';
import controller from './factoryToDefectRelationQuery.controller';

let factoryToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationQueryComponent;