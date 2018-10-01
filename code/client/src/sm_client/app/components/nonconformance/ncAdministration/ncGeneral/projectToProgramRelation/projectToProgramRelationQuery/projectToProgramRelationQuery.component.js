// LINT_TAG 913814F75C2C48107054F6F5442D57913D58254C188719E355F334C16F4E9939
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