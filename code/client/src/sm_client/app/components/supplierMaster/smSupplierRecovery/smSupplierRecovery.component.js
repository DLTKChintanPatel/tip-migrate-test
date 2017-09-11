'use strict';
import template from './smSupplierRecovery.html!text';
import controller from './smSupplierRecovery.controller';

let smSupplierRecoveryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smSupplierRecoveryComponent;
