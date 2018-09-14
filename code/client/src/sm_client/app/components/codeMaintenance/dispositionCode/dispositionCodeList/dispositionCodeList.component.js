// LINT_TAG 79D30BC91268C8856F0B529DD9312913ADE270FA358CAA479CD68ADC04D2CA22
'use strict';
import template from './dispositionCodeList.html!text';
import controller from './dispositionCodeList.controller';

let dispositionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeListComponent;
