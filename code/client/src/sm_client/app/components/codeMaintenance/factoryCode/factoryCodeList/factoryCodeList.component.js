// LINT_TAG 42F8EE5FA2359BECBE1E93EEAA624F3BDCA9A6AA62674EEC5DDEDD73B14D5535
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
