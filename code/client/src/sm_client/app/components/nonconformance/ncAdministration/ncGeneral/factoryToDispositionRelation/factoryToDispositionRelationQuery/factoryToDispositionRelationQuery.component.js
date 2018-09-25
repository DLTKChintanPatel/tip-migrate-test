// LINT_TAG E258B7D7853483BEF12F51AB2603FF891D481E14FDEB6CB6A635BE3D7C64E6E
'use strict';

import template from './factoryToDispositionRelationQuery.html!text';
import controller from './factoryToDispositionRelationQuery.controller';

let factoryToDispositionRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationQueryComponent;