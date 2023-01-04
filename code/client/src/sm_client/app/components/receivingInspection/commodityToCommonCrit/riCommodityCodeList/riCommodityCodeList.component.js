// LINT_TAG E63920ADC6864D4BE50185515513D3A58CCFC84498398E366D4579636ECD8F6B
'use strict';

import template from './riCommodityCodeList.html-modified.js';
import controller from './riCommodityCodeList.controller';

let riCommodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommodityCodeListComponent;
