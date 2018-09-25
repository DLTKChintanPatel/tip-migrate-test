// LINT_TAG A2EE31FDEEC8DC1E1A6853CAF47C532972F65E56ADF3D70EC0E9FAF9FACA3361
'use strict';

import template from './projectToProgramRelationList.html!text';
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