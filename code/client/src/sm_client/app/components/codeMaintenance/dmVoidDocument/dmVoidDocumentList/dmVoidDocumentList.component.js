// LINT_TAG 9285113A895D1348902F306E3116B396AFAF6412AC766913467FE48679D56929
'use strict';

import template from './dmVoidDocumentList.html-modified.js';
import controller from './dmVoidDocumentList.controller';

let dmVoidDocumentListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentListComponent;