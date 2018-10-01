// LINT_TAG 63310CDEF7A66E730A7B6AB0F720A5D6E372E8D3E7A4B302D8BC64BEF125944D
'use strict';

import template from './projectToProgramRelationProgramCode.html!text';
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