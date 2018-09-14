// LINT_TAG 342AEC678B43E10163756AC7BBE22A8A4373543D1DE36E8F14AE122759302998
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