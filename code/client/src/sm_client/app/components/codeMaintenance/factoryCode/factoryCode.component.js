// LINT_TAG 2E1541C3C9980CDD2CD6DAC895E07BF77FB30D64A1C8DBE1A1ACAAD9DDFE8BE0
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;
