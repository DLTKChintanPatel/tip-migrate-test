// LINT_TAG FE93BC0CDD68E8FE49BCC65A7E7B9F9DD2C1F50A7AE6FB0429F79EC60E2723E6
'use strict';

import template from './contractToProgramRelationList.html!text';
import controller from './contractToProgramRelationList.controller';

let contractToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationListComponent;