// LINT_TAG 8032D787D0F360A43A88CF8655882116621CF1923822D3B5F6BE99DB313E9F79
'use strict';

import template from './factoryToDispositionRelationList.html-modified.js';
import controller from './factoryToDispositionRelationList.controller';

let factoryToDispositionRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationListComponent;