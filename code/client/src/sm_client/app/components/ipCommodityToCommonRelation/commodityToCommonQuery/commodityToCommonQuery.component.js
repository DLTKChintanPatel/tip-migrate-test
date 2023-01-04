'use strict';

import template from './commodityToCommonQuery.html-modified.js';
import controller from './commodityToCommonQuery.controller';

let commodityToCommonQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityToCommonQueryComponent;
