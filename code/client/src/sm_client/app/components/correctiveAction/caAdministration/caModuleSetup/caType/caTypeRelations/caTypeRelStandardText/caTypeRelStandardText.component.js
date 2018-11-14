// LINT_TAG 105ECE9C2B58AE1009EA1564F6ED68C456AC682817AE307A4CBACCA91279645D
'use strict';
import template from './caTypeRelStandardText.html!text';
import controller from './caTypeRelStandardText.controller';

let caTypeRelStandardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelStandardTextComponent;