// LINT_TAG 4C74181515B2E3AD3352F6AE71363DADCCA0490245BB4EF7D64D7F68F5E156DC
'use strict';
import template from './rskTypeRelStandardText.html!text';
import controller from './rskTypeRelStandardText.controller';

let rskTypeRelStandardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeRelStandardTextComponent;