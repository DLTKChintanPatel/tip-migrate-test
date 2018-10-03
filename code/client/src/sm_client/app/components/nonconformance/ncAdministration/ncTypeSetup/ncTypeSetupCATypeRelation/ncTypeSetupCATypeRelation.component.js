// LINT_TAG 40B122A735F36F094D2824421774BA0CC221249E231E69216C8286FAEA02ABF4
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