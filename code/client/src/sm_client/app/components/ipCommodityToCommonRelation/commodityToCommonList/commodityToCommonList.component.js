'use strict';

import template from './commodityToCommonList.html!text';
import controller from './commodityToCommonList.controller';

let commodityToCommonListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityToCommonListComponent;
