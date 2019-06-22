'use strict';
// import template from './smSupplierRecovery.html!text';
// import controller from './smSupplierRecovery.controller';
import template from '../../supplierManagement/supplierRecovery/supplierRecovery.html!text';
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
