// LINT_TAG AA160017EAC18CD653F4266AB0EE8D7D170608F7D56C77AE5E12C09DA0CB89FA
'use strict';

import template from './processToDefectRelationQuery.html!text';
import controller from './processToDefectRelationQuery.controller';

let processToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationQueryComponent;