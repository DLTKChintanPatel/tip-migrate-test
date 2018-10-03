// LINT_TAG 79F6813223A7BFA3C51B4D786B7DD9613C4637EB1BB3F59616CD38C0736BCDBC
'use strict';

import template from './ncTypeSetupCATypeRelation.html!text';
import controller from './ncTypeSetupCATypeRelation.controller';

let ncTypeSetupCATypeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCATypeRelationComponent;