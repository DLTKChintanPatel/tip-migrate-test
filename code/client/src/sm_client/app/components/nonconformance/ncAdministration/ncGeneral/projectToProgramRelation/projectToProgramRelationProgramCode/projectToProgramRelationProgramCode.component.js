// LINT_TAG 2D06AC9D7F79E0D7231A1DB1868A48F7BA0EDDD1B110BEDFD91BA9D10465262E
'use strict';

import template from './projectToProgramRelationProgramCode.html-modified.js';
import controller from './projectToProgramRelationProgramCode.controller';

let projectToProgramRelationProgramCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToProgramRelationProgramCodeComponent;