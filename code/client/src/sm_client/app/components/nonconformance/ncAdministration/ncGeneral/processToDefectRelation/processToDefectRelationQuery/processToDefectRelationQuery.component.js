// LINT_TAG AA4BBC5998CAB6BE6AA9C9F7EB24D77C5EA7EF0F757CACF60055CA4B91B1C405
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