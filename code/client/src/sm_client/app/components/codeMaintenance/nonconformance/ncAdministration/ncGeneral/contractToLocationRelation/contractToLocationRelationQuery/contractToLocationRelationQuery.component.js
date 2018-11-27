// LINT_TAG 4BFBC9A50CD8D55B066CFC3D0C0CA379F1C16E107E0D179B8482465E020025E2
'use strict';

import template from './contractToLocationRelationQuery.html!text';
import controller from './contractToLocationRelationQuery.controller';

let contractToLocationRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationQueryComponent;