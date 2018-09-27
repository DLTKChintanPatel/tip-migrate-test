// LINT_TAG 28A221AB915D38D1E3FC8CA0FD3AF241C5C41799E7B5B2A3D3C11C97E5816A37
'use strict';

import template from './processToDefectRelationList.html!text';
import controller from './processToDefectRelationList.controller';

let processToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationListComponent;