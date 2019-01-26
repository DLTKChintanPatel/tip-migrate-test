// LINT_TAG 595B4867E5F16E85E9FF1981EBDB22928AE5A4E647C3914E8C0C46D2FBECEF0D
'use strict';
import template from './gtProcessCalResult.html!text';
import controller from './gtProcessCalResult.controller';

let gtProcessCalResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessCalResultComponent;
