'use strict';
import template from './supplierCommAdmin.html!text';
import controller from './supplierCommAdmin.controller';

let supplierCommAdminComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierCommAdminComponent;