// LINT_TAG DA568AB30AAAF0238F614EDD86E5DAD8D17188CD9978E6AD1EBA9F4FCDD51089
'use strict';

import template from './dmVoidDocumentQuery.html-modified.js';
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