// LINT_TAG 62E3CECDFC8E85F876FB856C5A19A582255E956980DC43197BF556D4D6B5DBBC
'use strict';

import template from './processToDefectRelationList.html-modified.js';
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