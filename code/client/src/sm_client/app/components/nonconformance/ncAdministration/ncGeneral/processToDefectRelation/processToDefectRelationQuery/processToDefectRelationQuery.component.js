// LINT_TAG 4706A146709E2B487DCCC66F293ECE38F64FA59C66F9E89FD78198EB9E41253A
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