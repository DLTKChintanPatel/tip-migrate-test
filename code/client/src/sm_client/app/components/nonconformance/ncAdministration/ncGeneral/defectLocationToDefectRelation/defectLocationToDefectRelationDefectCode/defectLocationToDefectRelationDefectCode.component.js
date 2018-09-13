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