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