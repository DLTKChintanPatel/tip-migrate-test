'use strict';

import template from './dmTypeIntegration.html!text';
import controller from './dmTypeIntegration.controller';

let dmTypeIntegrationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeIntegrationComponent;