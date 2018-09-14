// LINT_TAG 63C3B042D5049281D5BC6942B27F04A35A42107D4BFBE1304CF72B8919AA71
'use strict';
import template from './dispositionCode.html!text';
import controller from './dispositionCode.controller';

let dispositionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeComponent;