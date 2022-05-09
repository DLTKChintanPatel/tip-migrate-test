'use strict';

import template from './ncTypeSetupPopup.html';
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