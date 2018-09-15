// LINT_TAG 7C427B03B035CC0E925E93E4020ABCAFAB379302CAB9B91F310380CBEA613353
'use strict';

import template from './defectLocationToDefectRelationDefectCode.html!text';
import controller from './defectLocationToDefectRelationDefectCode.controller';

let defectLocationToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationDefectCodeComponent;