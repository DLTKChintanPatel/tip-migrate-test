// LINT_TAG 6F8D6DCE3DEE6EA55933DF651F7B32226D9BAC06FA00F8C939C69536CF3110C3
'use strict';

import template from './factoryToDefectRelationList.html!text';
import controller from './factoryToDefectRelationList.controller';

let factoryToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationListComponent;