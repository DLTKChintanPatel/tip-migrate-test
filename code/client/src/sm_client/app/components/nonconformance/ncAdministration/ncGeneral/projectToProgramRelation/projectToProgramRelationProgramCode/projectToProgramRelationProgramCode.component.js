// LINT_TAG 564155C875C05A8E9EC3951C6421A4380C16DCA4DC58643CBE355BB819362616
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