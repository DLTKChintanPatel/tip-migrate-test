// LINT_TAG 8DEC0D443C3B8B8ECCB6E02836577B3966D240585D93485BE1DC11122157993E
'use strict';

import template from './factoryToOperationRelationOperationCode.html-modified.js';
import controller from './factoryToOperationRelationOperationCode.controller';

let factoryToOperationRelationOperationCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToOperationRelationOperationCodeComponent;