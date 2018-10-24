// LINT_TAG 3D8BF3B7EED61D988E51E137195F046DE50B1A459C6D9220448D88D28302E66D
'use strict';

import template from './globalProductParametersPasswordRequirements.html!text';
import controller from './globalProductParametersPasswordRequirements.controller';

let globalProductParametersPasswordRequirementsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersPasswordRequirementsComponent;