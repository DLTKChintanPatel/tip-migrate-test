// LINT_TAG CCAB4D28B4A457CA3086AEEB46842CB547F47E72DF798177137437A20A76AAE5
'use strict';

import template from './dmVoidDocumentForm.html!text';
import controller from './dmVoidDocumentForm.controller';

let dmVoidDocumentFormComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentFormComponent;