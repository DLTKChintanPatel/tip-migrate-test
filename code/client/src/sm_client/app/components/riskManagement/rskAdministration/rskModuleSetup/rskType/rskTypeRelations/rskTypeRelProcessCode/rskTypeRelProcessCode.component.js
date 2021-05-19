// LINT_TAG 2E2C0B588B9AB2F406F539AC66C0D3DD536086321C83D87104E0974B08422035
'use strict';
import template from './rskTypeRelProcessCode.html!text';
import controller from './rskTypeRelProcessCode.controller';

let rskTypeRelProcessCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeRelProcessCodeComponent;