// LINT_TAG 626E37CD9AFD5D0814D24D88728606920A39F18B548C0FFDCB290854E2CDB49D
'use strict';
import template from './caTypeRelCorrectiveAction.html!text';
import controller from './caTypeRelCorrectiveAction.controller';

let caTypeRelCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCorrectiveActionComponent;