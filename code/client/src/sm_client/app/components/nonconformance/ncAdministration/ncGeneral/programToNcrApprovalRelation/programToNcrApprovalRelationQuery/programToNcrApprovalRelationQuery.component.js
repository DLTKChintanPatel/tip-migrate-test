// LINT_TAG 346C0AAB808B1EAEC715F1DB80773FA57794ED4BCF03BCA717695BDE786CAA8F
'use strict';

import template from './programToNcrApprovalRelationQuery.html-modified.js';
import controller from './programToNcrApprovalRelationQuery.controller';

let programToNcrApprovalRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationQueryComponent;