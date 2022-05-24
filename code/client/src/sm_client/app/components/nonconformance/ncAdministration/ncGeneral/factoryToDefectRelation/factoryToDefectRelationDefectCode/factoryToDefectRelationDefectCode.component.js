// LINT_TAG 43E85D76542967A23236A5C6C1BD02B45F2F5D98018BEC2F1636DFDF961F4EBD
'use strict';

import template from './factoryToDefectRelationDefectCode.html-modified.js';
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