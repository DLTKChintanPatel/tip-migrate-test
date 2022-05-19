// LINT_TAG 4E1E7860D7DAE3F7124FB3F6D0B5A990E5517987E37EF4582309B6B497D9E617
'use strict';

import template from './projectToProgramRelationList.html-modified.js';
import controller from './projectToProgramRelationList.controller';

let projectToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToProgramRelationListComponent;