// LINT_TAG 4B9CEE4B556A2FC323A5CFE97B5D6240774B434EAFCDA2DA54072483E2A83121
'use strict';

import template from './projectToProgramRelationQuery.html!text';
import controller from './projectToProgramRelationQuery.controller';

let projectToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToProgramRelationQueryComponent;