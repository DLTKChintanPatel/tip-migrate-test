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