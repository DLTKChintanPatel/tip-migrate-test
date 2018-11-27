// LINT_TAG A0CF847DF6D2137C02E74EDF20C1750D5FDF46A2B23D2D8FE2C68DC0244C49AC
'use strict';

import template from './ncTypeSetupVoidRevReassign.html!text';
import controller from './ncTypeSetupVoidRevReassign.controller';

let ncTypeSetupVoidRevReassignComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupVoidRevReassignComponent;