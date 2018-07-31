'use strict';

import template from './ipCommodityToCommonRelation.html!text';
import controller from './ipCommodityToCommonRelationState.controller';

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