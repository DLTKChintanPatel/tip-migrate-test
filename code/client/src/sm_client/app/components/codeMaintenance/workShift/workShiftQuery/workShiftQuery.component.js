// LINT_TAG 39EAD9EAD828302C571C29D838D67B1D989302FEBE9DD725BEB215ACD812D6E3
'use strict';
import template from './workShiftQuery.html!text';
import controller from './workShiftQuery.controller';

let workShiftQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftQueryComponent;
