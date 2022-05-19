'use strict';

import template from './ipCommodityToCommonRelation.html-modified.js';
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