// LINT_TAG 32EBA21E9CA23BD30450BAA99A67C78F8511ECCB3EA0412818478ACA298887E1
'use strict';

import template from './contractToLocationRelationLocationCode.html!text';
import controller from './contractToLocationRelationLocationCode.controller';

let contractToLocationRelationLocationCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationLocationCodeComponent;