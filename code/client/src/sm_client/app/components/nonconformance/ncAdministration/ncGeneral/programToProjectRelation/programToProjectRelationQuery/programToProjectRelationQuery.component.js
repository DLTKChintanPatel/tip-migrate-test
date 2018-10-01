// LINT_TAG 128DE80D46E7ADF2EDC9079FD2E996A48EDC47A5ABAC357B423B0F0B41500A82
'use strict';

import template from './programToProjectRelationQuery.html!text';
import controller from './programToProjectRelationQuery.controller';

let programToProjectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationQueryComponent;