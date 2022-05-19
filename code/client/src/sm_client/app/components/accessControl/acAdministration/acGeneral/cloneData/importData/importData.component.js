// LINT_TAG 17386461C7EA0B8B8E56FCBEC12F37C6FD710162159E5C76E3E2431EC04E79B7
'use strict';

import template from './importData.html-modified.js';
import controller from './importData.controller';

let importDataComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default importDataComponent;