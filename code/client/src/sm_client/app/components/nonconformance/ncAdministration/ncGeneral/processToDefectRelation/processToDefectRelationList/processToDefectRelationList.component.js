// LINT_TAG 91E70A725B4FBD4CAFD2C47405EB5666BB698AD4965C91CF8E99DA2B8E1F10A7
'use strict';

import template from './processToDefectRelationList.html!text';
import controller from './processToDefectRelationList.controller';

let processToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationListComponent;