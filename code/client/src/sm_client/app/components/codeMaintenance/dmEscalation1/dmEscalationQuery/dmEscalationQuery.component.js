// LINT_TAG A5DABA3B01FA5CE0360AD77AB8398C4E3049A198456DF264405AD1CB149B0D63
'use strict';

import template from './dmEscalationQuery.html-modified.js';
import controller from './dmEscalationQuery.controller';

let dmEscalationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmEscalationQueryComponent;