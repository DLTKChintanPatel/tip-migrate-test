// LINT_TAG BBC99B7F182D891FC7DC25C27780358967B8D3EAE9F5E0DD4BB7D03FCF32B2F0
'use strict';

import template from './dmTaskPlanTemplateList.html-modified.js';
import controller from './dmTaskPlanTemplateList.controller';

let dmTaskPlanTemplateListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTaskPlanTemplateListComponent;