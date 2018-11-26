// LINT_TAG 2C1121DEE395EC89975F0C82C60C6D2C001CBC333FF9D1B9FDD75B0637B333C3
'use strict';

import template from './dmVoidDocumentQuery.html!text';
import controller from './dmVoidDocumentQuery.controller';

let dmVoidDocumentQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentQueryComponent;