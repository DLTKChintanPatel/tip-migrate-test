// LINT_TAG 322D4B64815AA546125D60A094EB5E07FE0143B3B703F85795C41EB1B0BBB2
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