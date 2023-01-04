// LINT_TAG 9EB0C9AF71BF25364AE676018C1CA3EBD9CFCE5C6A20756717BC6DCBBAF83C94
'use strict';
import template from './riCommodityToCommonCrit.html-modified.js';
import controller from './riCommodityToCommonCrit.controller';

let riCommodityToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommodityToCommonCritComponent;