// LINT_TAG 5BA17FB6959F574350B9AFC2C50A9B96DCA2B675B6324CBE7F9AA78562807BEC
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