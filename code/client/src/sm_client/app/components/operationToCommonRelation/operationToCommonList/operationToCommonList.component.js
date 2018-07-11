'use strict';

import template from './operationToCommonList.html!text';
import controller from './operationToCommonList.controller';

let operationToCommonListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationToCommonListComponent;
