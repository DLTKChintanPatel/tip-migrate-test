// LINT_TAG C2F1404DC3C9FC286295FFD1B75169AD1D887A421BE7FE04B7CA7DC45659074A
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;
