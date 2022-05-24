// LINT_TAG 6F83E1610BFE5069B91B6244CA3E59810AD095C217214A81E8ED4EB728245AEF
'use strict';

import template from './programToProjectRelationProjectCode.html-modified.js';
import controller from './programToProjectRelationProjectCode.controller';

let programToProjectRelationProjectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationProjectCodeComponent;