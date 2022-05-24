// LINT_TAG EC4F88F1E3C323CB20BB217B4C2C66E6ACAFFF5825DF5EB19860AB3C573E4FAC
'use strict';

import template from './defectLocationToDefectRelationDefectCode.html-modified.js';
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