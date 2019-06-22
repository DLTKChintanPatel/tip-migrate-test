'use strict';

import template from './qualitative.html!text';
import controller from './qualitative.controller';

let qualitativeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default qualitativeComponent;