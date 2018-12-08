// LINT_TAG 8F042CFE52C76D8105BC2FCE300E74758D896C5D5246FF1814DAE08C111AADFB
'use strict';

import template from './dmTypeCategoryRelation.html!text';
import controller from './dmTypeCategoryRelation.controller';

let ncTypeSetupTaskPlanTemplateComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupTaskPlanTemplateComponent;