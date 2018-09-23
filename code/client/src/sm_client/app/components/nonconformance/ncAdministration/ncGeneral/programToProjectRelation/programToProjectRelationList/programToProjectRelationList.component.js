// LINT_TAG 16263F4704C1A0F5462C3EDC9CC3196DB2D21F390C8072E3B0D84187A7F2CD38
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