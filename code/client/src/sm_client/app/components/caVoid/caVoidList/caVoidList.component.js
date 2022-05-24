// LINT_TAG 7FF556B3F5C30E5D4236AD616D9D69480A714804D3EF1592A9E1F8FBD8F893A1
'use strict';

import template from './caVoidList.html-modified.js';
import controller from './caVoidList.controller';

let caVoidListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caVoidListComponent;