// LINT_TAG 790664E5F98A9744C3F5B684D739F1464BD046216BB16D7334D45D6354B57A4E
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