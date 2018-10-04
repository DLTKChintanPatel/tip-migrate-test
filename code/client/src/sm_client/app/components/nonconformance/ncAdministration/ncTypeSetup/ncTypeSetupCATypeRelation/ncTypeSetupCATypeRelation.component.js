// LINT_TAG 1F998FAE34AD107150CE336065722CFD8857CDD14A8F202048203F4234B9549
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