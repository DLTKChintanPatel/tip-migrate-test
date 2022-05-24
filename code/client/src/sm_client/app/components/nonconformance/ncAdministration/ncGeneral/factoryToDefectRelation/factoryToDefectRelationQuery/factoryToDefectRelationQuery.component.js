// LINT_TAG 4BE532BDDBE7975407C237BB5A4603DE37B2480A63C7BBB06B30B5B09ABBBC1A
'use strict';

import template from './factoryToDefectRelationQuery.html-modified.js';
import controller from './factoryToDefectRelationQuery.controller';

let factoryToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationQueryComponent;