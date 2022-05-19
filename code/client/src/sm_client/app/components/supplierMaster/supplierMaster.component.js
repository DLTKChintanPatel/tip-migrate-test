'use strict';
import template from './supplierMaster.html-modified.js';
import controller from './supplierMasterState.controller';

let supplierMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierMasterComponent;