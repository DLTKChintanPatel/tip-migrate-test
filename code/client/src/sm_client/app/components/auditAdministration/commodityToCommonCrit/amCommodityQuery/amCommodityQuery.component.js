'use strict';

import template from './amCommodityQuery.html-modified.js';
import controller from './amCommodityQuery.controller';

let amCommodityQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommodityQueryComponent;
