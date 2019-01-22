// LINT_TAG AB9568B7A16CCC7CF2D27ED15E4AE17B97B3DB1FF52532C21303E1EB02923E01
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
