// LINT_TAG 20232C273F4872E20C43BB44A26A4C49B5504A5EB829F22708F94728409B1C3D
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