// LINT_TAG 1A5988EDCCCD040A5637913480623B3D9AAA10799A4B97437EB34FACB0DF371
'use strict';
import template from './workorderTypeList.html-modified.js';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;
