// LINT_TAG 6E4EE9AD2158D9A62B81E5DDDEE188E3CCFFFDB0EF8367D14426B7DB936969E5
'use strict';

import template from './programToProjectRelationQuery.html-modified.js';
import controller from './programToProjectRelationQuery.controller';

let programToProjectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationQueryComponent;