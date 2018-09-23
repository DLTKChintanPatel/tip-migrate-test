// LINT_TAG FAE7814D6E90A17643C4ACD084F34D64C189C1C25E2D6A175BFFAE229EAF34B1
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