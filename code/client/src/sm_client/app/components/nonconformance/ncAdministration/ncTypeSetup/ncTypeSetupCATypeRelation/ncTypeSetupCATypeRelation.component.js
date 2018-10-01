// LINT_TAG 250582D5909131484478C23C32C6D49E2B72CB1CC6DDE57567E3641283D08062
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