// LINT_TAG E93D49DAB77B2B10565F7A72F1A777D02471A6F772B37C7FB01EEC1833BDDEE0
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