'use strict';

import template from './operationCodeQuery.html!text';
import controller from './operationCodeQuery.controller';

let operationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeQueryComponent;
