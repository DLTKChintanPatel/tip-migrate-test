// LINT_TAG 824E8F57C2D4DF42E30671BC38A7E84BDDAC1A6FB953FB12E1B300AB4FA01984
'use strict';

import template from './factoryToDefectRelationQuery.html!text';
import controller from './factoryToDefectRelationQuery.controller';

let factoryToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationQueryComponent;