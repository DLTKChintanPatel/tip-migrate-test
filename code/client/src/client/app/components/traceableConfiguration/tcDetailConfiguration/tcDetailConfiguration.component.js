'use strict';

import template from './tcDetailConfiguration.html!text';
import controller from './tcDetailConfiguration.controller';

let tcDetailConfigurationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcDetailConfigurationComponent;
