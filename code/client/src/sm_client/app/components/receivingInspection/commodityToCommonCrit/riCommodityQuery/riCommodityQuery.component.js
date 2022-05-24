// LINT_TAG B198AF9D5EF44FD96F5C772D9CECE5FCA2D594F6A2E9F13A56AEE0407B324313
'use strict';

import template from './riCommodityQuery.html-modified.js';
import controller from './riCommodityQuery.controller';

let riCommodityQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommodityQueryComponent;
