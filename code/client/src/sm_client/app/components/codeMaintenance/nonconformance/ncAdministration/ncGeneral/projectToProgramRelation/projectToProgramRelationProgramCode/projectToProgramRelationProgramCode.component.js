// LINT_TAG EA849ABDA0A2D5FE5CF05CA8CE927621BBB1DBE0D4E1F6C70A3132339CCA4859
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