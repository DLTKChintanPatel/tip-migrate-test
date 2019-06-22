'use strict';

import template from './processToCommonQuery.html!text';
import controller from './processToCommonQuery.controller';

let processToCommonQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processToCommonQueryComponent;
