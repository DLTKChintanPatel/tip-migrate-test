// LINT_TAG BF8DAED3E5BFACFA30824315D7CAA616BD78CB6E4B9585829AC31F0B9F04C7BC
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