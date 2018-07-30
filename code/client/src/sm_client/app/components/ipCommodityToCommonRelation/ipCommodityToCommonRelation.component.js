'use strict';

import template from './ipCommodityToCommonRelation.html!text';
import controller from './ipCommodityToCommonRelation.controller';

let ipCommodityToCommonRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommodityToCommonRelationComponent;