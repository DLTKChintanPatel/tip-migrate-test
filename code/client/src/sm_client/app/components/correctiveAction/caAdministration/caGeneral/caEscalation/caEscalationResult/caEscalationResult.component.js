// LINT_TAG 940727F32AA5162C3888C43588BAB500D43187F731F77C1B776ED5A4456AEF9D
'use strict';

import template from './caEscalationResult.html-modified.js';
import controller from './caEscalationResult.controller';

let caEscalationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caEscalationResultComponent;