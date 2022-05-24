// LINT_TAG 44A7D9ECFB455EB6E4CB1E1C64231933AAD6613F5E179A961200F7FEC4B065FA
'use strict';
import template from './chVoidComplaintList.html-modified.js';
import controller from './chVoidComplaintList.controller';

let chVoidComplaintListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintListComponent;
