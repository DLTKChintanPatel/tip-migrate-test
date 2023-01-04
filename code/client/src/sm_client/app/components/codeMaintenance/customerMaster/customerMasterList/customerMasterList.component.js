// LINT_TAG 3F388693077942B1FE99134BB131CBF4E0B6D6CD85486EFB089300A971A71589
'use strict';
import template from './customerMasterList.html-modified.js';
import controller from './customerMasterList.controller';

let customerMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterListComponent;
