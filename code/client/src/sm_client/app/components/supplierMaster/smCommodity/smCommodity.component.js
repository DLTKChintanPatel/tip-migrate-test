'use strict';
import template from './smCommodity.html-modified.js';
import controller from './smCommodity.controller';

let smCommodityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smCommodityComponent;
