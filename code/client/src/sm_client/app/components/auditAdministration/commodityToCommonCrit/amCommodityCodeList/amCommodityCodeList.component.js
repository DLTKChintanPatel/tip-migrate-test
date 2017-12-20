'use strict';

import template from './amCommodityCodeList.html!text';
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
