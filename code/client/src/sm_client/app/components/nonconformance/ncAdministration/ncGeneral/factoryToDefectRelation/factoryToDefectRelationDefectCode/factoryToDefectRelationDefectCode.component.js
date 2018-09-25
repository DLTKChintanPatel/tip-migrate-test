// LINT_TAG 6BC789331E3A25B3FF37F4AFAB1678B28031EBAAB4CEE1572B2A10617BCDBE48
'use strict';

import template from './factoryToDefectRelationDefectCode.html!text';
import controller from './factoryToDefectRelationDefectCode.controller';

let factoryToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationDefectCodeComponent;