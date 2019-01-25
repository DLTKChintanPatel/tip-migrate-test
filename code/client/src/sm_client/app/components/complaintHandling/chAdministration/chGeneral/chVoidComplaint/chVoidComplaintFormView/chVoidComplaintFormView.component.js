// LINT_TAG FF89566E03DEA3DD85F02CA2E91B05122BE2EF44A7599EA703310D09E243D143
'use strict';
import template from './chVoidComplaintFormView.html!text';
import controller from './chVoidComplaintFormView.controller';

let chVoidComplaintFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintFormViewComponent;
