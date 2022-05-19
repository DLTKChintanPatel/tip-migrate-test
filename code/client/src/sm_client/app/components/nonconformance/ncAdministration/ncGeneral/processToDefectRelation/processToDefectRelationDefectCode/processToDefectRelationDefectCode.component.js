// LINT_TAG B27A8D804EB8BC2FFA4C15D7068147BA5E4A7735509903126BD872F920778743
'use strict';

import template from './processToDefectRelationDefectCode.html-modified.js';
import controller from './processToDefectRelationDefectCode.controller';

let processToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationDefectCodeComponent;