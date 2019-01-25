// LINT_TAG F5EF7F988F46C230F056509A24FB31D11D64A88770AFC1ADC9157F20FD170565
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
