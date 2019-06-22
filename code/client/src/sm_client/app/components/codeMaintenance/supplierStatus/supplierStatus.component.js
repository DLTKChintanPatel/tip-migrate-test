'use strict';

import template from './supplierStatus.html!text';
import controller from './supplierStatus.controller';

let supplierStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierStatusComponent;
