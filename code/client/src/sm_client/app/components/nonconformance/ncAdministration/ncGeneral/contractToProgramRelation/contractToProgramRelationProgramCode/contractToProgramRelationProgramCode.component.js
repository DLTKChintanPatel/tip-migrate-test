// LINT_TAG 16C49D0A1EA906AF4BF9829193C8A3025B12976583D217AEEC09A96830D82C0C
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