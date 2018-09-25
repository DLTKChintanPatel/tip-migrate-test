// LINT_TAG EC551F27A89CC69FB09C9BA832A9F89E600E67783D8B4570885234E0E8720014
'use strict';

import template from './programToProjectRelationList.html!text';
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