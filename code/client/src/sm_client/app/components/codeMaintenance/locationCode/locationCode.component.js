// LINT_TAG 9454B96D156762CDD20D7ED26E14DB8D9E93F1C1BE05D26FA4FCF8ED36513E46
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
