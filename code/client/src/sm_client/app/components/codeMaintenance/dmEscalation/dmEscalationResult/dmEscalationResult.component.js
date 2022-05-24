// LINT_TAG D592690F8C4B968431793A75D11DA7D048C730F76AF8BF212749A302AE57F0BC
'use strict';

import template from './dmEscalationResult.html-modified.js';
import controller from './dmEscalationResult.controller';

let dmEscalationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmEscalationResultComponent;