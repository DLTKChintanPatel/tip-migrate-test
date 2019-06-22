'use strict';

import template from './qualitativeIndicator.html!text';
import controller from './qualitativeIndicator.controller';

let qualitativeIndicatorComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default qualitativeIndicatorComponent;
