'use strict';
import template from './supplierGridView.html-modified.js';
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