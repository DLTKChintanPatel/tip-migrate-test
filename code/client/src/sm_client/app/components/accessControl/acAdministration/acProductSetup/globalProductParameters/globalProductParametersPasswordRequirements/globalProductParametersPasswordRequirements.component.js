// LINT_TAG 11EE19B6715371CFCCECCE70A2CCE2A1F5A55B088758FA0CE330B7E5A53F9EF2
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