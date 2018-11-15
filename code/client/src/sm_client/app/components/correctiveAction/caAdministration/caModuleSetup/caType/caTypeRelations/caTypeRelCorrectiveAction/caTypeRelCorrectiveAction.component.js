// LINT_TAG 8FC5FACD47D2BF5124DEC8F4076ADFE3B3F197F31F5896A25044CB2209E7CB39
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