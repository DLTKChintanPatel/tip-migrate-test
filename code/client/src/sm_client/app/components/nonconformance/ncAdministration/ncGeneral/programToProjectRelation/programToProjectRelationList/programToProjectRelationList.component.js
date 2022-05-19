// LINT_TAG 4ED1CC21F07F0FC4450754F2DAED5AFB97157185666EC7E1C652A6AC6C1D82D6
'use strict';

import template from './programToProjectRelationList.html-modified.js';
import controller from './programToProjectRelationList.controller';

let programToProjectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationListComponent;