// LINT_TAG D8E757CAA0C469EB3E15797C7BC5E1AC15099C3A4828B9D9EF6E0EFE09D95392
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