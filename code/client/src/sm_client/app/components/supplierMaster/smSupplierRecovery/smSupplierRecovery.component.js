'use strict';
// import template from './smSupplierRecovery.html';
// import controller from './smSupplierRecovery.controller';
import template from '../../supplierManagement/supplierRecovery/supplierRecovery.html';
import controller from '../../supplierManagement/supplierRecovery/supplierRecovery.controller';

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
