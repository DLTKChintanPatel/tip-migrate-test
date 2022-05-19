// LINT_TAG 6664DD6C06A902117F6AD69B1D61ED8127372061C3D25CBF4BA63FA4B9B9E4B2
'use strict';
import template from './repairList.html-modified.js';
import controller from './repairList.controller';

let repairListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairListComponent;
