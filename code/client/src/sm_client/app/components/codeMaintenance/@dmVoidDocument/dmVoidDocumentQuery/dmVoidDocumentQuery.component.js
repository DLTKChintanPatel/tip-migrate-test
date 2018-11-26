// LINT_TAG AC03BBA8DA333CFC6BC0EE0F0B8316053B62C1B825ACA108E6BEE87E82157759
'use strict';

import template from './dmVoidDocumentQuery.html!text';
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