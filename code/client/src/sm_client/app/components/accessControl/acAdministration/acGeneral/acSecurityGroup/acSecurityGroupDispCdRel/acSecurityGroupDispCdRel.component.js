// LINT_TAG 6FC377B169E5688D426EE727E132F41EE73E91AB6D8CAF2CDC15C603285EC183
'use strict';

import template from './acSecurityGroupDispCdRel.html!text';
import controller from './acSecurityGroupDispCdRel.controller';

let acSecurityGroupDispCdRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupDispCdRelComponent;