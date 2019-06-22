'use strict';
import template from './supplierGridView.html!text';
import controller from './supplierGridView.controller';

let supplierGridViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierGridViewComponent;