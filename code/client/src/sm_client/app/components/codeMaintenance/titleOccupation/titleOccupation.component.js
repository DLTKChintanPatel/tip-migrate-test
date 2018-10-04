// LINT_TAG 779F9E46F31DACED156633CD9C59F29EB6E3635AB7E647B9D4B207EF537EE324
'use strict';

import template from './titleOccupation.html!text';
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
