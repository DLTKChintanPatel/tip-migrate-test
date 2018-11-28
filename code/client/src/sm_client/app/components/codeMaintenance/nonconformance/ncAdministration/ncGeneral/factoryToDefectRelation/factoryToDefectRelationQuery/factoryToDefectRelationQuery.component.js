// LINT_TAG 7B0F13B77D0CDB873A37DCE8BA449890C6A0EA2B172C41BD3DF37747BE742CF4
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