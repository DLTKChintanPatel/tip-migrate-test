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