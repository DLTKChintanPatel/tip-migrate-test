// LINT_TAG 4785800BCB2076F59160353A9E87CC6BFF9FACA18ED36D1BAB38AB7E14B7FE60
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