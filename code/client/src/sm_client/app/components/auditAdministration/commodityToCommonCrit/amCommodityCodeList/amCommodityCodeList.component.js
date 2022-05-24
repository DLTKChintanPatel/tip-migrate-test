'use strict';

import template from './amCommodityCodeList.html-modified.js';
import controller from './amCommodityCodeList.controller';

let amCommodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommodityCodeListComponent;
