'use strict';
import template from './byCommodityCode.html!text';
import controller from './byCommodityCode.controller';

let byCommodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default byCommodityCodeComponent;