'use strict';
import template from './amCommodityToCommonCrit.html!text';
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