// LINT_TAG ADE5D6E04C39884118B3AA84E7E5FB8FD2EE47E0C6395C751092510E1F0BFBDA
'use strict';

import template from './contractToProgramRelationProgramCode.html-modified.js';
import controller from './contractToProgramRelationProgramCode.controller';

let contractToProgramRelationProgramCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationProgramCodeComponent;