// LINT_TAG 79867A4FD0CDA85874AD307A788E87FB5AC6AB8089DD2E078D32D0E53ED88796
'use strict';

import template from './contractToProgramRelationProgramCode.html!text';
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