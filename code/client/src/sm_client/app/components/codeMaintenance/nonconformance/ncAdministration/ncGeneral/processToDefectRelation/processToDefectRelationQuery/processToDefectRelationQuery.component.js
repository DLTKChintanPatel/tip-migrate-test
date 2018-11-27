// LINT_TAG 22163C8FA024DF586CCA99D7299FBE2BB0272328B75BDD649D14CF52D1C90516
'use strict';

import template from './processToDefectRelationQuery.html!text';
import controller from './processToDefectRelationQuery.controller';

let processToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationQueryComponent;