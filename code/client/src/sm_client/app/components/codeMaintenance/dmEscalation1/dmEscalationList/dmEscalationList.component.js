// LINT_TAG 42550D5803F8B343B867D6BF678418551C0FE4A23DFC161A4EC5BDD27F89D268
'use strict';

import template from './dmEscalationList.html-modified.js';
import controller from './dmEscalationList.controller';

let dmEscalationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmEscalationListComponent;