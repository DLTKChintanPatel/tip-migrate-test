// LINT_TAG E2E840F95B653FF3B20C4EC50F18604C1A7E576EC64C2252FA97AE2563C60626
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