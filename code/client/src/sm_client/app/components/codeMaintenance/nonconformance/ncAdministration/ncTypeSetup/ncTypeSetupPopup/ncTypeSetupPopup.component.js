// LINT_TAG CAF62A6732E628367F992203498B93C6FFF6449A1B3DCC98F379A33665F3D9CB
'use strict';

import template from './ncTypeSetupPopup.html!text';
import controller from './ncTypeSetupPopup.controller';

let ncTypeSetupPopupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupPopupComponent;