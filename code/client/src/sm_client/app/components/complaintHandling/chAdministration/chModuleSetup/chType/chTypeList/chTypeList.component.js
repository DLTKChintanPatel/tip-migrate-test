// LINT_TAG 259DB99835E864F5F4B7BCC68C9014DFDB44820CCEAA9F0EC3F191AA648A49A
'use strict';
import template from './chTypeList.html-modified.js';
import controller from './chTypeList.controller';

let chTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeListComponent;