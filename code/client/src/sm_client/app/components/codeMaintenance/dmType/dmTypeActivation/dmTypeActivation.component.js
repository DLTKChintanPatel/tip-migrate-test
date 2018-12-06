'use strict';

import template from './dmTypeActivation.html!text';
import controller from './dmTypeActivation.controller';

let dmTypeActivationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeActivationComponent;