// LINT_TAG 23DEF3EA02B5C05FC7DDEA20FAAB977F98313BDCECEBBB34B5CCA9D26877715A
'use strict';

import template from './programToNcrApprovalRelationResult.html!text';
import controller from './programToNcrApprovalRelationResult.controller';

let programToNcrApprovalRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationResultComponent;