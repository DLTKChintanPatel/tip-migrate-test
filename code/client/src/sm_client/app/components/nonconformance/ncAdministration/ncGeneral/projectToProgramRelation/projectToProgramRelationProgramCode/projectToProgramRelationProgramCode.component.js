// LINT_TAG 5F434ACB7E5DE7CDF604A73F3931DF3756E84663DAD1BA2A4B99A497134AAEF4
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