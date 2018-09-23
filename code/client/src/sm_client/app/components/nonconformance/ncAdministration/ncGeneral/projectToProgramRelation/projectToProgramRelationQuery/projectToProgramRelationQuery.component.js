// LINT_TAG 557BE66AA42E6EBD8D9330BB164E8FD7F2D708E5D0018B469CFE55EF71D24447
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