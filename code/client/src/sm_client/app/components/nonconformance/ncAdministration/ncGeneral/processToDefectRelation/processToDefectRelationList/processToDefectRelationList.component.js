// LINT_TAG C0EDCED2A4AFC034B8EA15AAAC9D6C6854430BD3967087508B1DD9E0DCE58FF2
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