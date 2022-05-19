// LINT_TAG 74CD83C1ADBFB1BD30EED93118245D55AFC574C2A725EAAC279DCD7B7D191FF3
'use strict';

import template from './titleOccupation.html-modified.js';
import controller from './titleOccupationState.controller';

let titleOccupationComponent = function() {
    return {
        template,
        controller,
        restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default titleOccupationComponent;
