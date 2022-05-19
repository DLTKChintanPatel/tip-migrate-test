// LINT_TAG 993075BBE10B95A0F93B1008E2D3C6A0DCC2D7A724325284FE315F366C8DA03D
'use strict';

import template from './caVoidQuery.html-modified.js';
import controller from './caVoidQuery.controller';

let caVoidQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caVoidQueryComponent;