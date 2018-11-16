// LINT_TAG 2C44852A0EDA22F9A5644A6F88A95B0FE4B23222D5751A9E5AAA5E7736D63C60
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
