// LINT_TAG 71999A794A8911EC9F035B401528B90F862588C8AA21B9E6B429BAFA71F50D14
'use strict';

import template from './projectToNcrApprovalRelationResult.html!text';
import controller from './projectToNcrApprovalRelationResult.controller';

let projectToNcrApprovalRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationResultComponent;