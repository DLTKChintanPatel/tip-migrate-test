'use strict';

import template from './ncTypeSetupPopup.html-modified.js';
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