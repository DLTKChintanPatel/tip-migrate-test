// LINT_TAG 980B4EF65AA2228D5C84D588672C287269D64E432B34DAB7661FEB47EBF0095C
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