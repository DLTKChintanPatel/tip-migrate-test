'use strict';
import template from './amCommodityToCommonCrit.html-modified.js';
import controller from './amCommodityToCommonCrit.controller';

let amCommodityToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommodityToCommonCritComponent;