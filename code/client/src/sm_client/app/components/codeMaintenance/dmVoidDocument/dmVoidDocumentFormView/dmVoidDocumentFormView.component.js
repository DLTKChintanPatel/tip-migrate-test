// LINT_TAG 220352397E23C559CB9D4ECF4CD6AA40C9BEEF943E35EB49E471A8AC22272DAD
'use strict';

import template from './dmVoidDocumentFormView.html-modified.js';
import controller from './dmVoidDocumentFormView.controller';

let dmVoidDocumentFormViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentFormViewComponent;