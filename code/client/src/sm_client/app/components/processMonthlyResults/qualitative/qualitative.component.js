'use strict';

import template from './qualitative.html-modified.js';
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