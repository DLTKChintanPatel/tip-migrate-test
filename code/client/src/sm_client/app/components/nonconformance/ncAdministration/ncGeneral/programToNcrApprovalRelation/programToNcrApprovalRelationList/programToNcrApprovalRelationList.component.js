// LINT_TAG 436D95250CE0252354685EADF9A43CF86CC4CCEB6B564DBFDECF1C1C509F8DBF
'use strict';

import template from './programToNcrApprovalRelationList.html-modified.js';
import controller from './programToNcrApprovalRelationList.controller';

let programToNcrApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationListComponent;