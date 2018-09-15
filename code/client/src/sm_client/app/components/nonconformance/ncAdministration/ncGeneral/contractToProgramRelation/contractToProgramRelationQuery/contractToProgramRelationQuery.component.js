// LINT_TAG CC4E70B0F0D45524AD4F2260DBDA0A39D68A61213F2EC0514EEA41ABA4113C13
'use strict';

import template from './contractToProgramRelationQuery.html!text';
import controller from './contractToProgramRelationQuery.controller';

let contractToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationQueryComponent;