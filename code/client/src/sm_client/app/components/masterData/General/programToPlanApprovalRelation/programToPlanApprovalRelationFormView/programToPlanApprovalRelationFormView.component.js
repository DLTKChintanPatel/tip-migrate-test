// LINT_TAG 2965FFAC6AFCF57D6733EB14503468E5C6832FD740D9ABEB006BA39306D6A171
'use strict';

import template from './programToPlanApprovalRelationFormView.html-modified.js';
import controller from './programToPlanApprovalRelationFormView.controller';

let programToPlanApprovalRelationFormViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToPlanApprovalRelationFormViewComponent;