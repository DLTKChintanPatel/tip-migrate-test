// LINT_TAG 4053C7176B5BEB98A2310AE04DF1A2CA586DFB2A467520FE0C1E4BCE555A851B
'use strict';
import template from './warehouseList.html-modified.js';
import controller from './warehouseList.controller';

let warehouseListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default warehouseListComponent;
