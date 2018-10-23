// LINT_TAG 45A80EF7AEF9E2EDA07870BEE921F85E1E042E35F671B60DBEAB913BA8E961D1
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