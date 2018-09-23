// LINT_TAG 3A69CBC72C38A2337F3E311D37055C2BD06CEDBDB3A7668F3E161B316F0DA17E
'use strict';

import template from './factoryToDefectRelationList.html!text';
import controller from './factoryToDefectRelationList.controller';

let factoryToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationListComponent;