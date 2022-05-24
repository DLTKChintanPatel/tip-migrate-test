// LINT_TAG 8B417BF86ACD6E7746D9DFCC3D4885B7256993826680B21D817EBAC9EFCB24B0
'use strict';
import template from './customerMasterQuery.html-modified.js';
import controller from './customerMasterQuery.controller';

let customerMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterQueryComponent;
