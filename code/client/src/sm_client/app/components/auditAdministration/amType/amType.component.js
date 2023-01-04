// LINT_TAG 86F89A6B31DF3E3EDFB017BABA000AD4B90F4857DFD4C8757712E0FDFF8FEC70
'use strict';
import template from './amType.html-modified.js';
import controller from './amTypeState.controller';

let amTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeComponent;