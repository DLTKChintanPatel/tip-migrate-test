// LINT_TAG 61C9A3031D8419C4E3B9157E1BD0CF32BD6E28BCE2CEFAEA936C7D0620AEE9E5
'use strict';
import template from './commodityCodeQuery.html!text';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;
