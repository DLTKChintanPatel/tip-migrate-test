// LINT_TAG 3243C9D85E9B8F106D6401897A1A806CD0D7CB07DC8DB260C67C4DDC52B4743C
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