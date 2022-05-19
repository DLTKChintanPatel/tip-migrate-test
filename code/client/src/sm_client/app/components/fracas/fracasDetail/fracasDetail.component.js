// LINT_TAG B15C9DF195B81A9228D2B0FFA9EC708B0DDFB7713951FF0036BE29AEBBE7D818
'use strict';

import template from './fracasDetail.html-modified.js';
import controller from './fracasDetail.controller';

let fracasDetailComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default fracasDetailComponent;