// LINT_TAG 436D95250CE0252354685EADF9A43CF86CC4CCEB6B564DBFDECF1C1C509F8DBF
'use strict';

import template from './dmDepartmentToApprovalRelationList.html-modified.js';
import controller from './dmDepartmentToApprovalRelationList.controller';

let dmDepartmentToApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmDepartmentToApprovalRelationListComponent;