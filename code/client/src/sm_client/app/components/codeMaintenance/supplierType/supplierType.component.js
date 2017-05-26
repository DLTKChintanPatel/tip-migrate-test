'use strict';

import template from './supplierType.html!text';
import controller from './supplierType.controller';

let supplierTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierTypeComponent;
