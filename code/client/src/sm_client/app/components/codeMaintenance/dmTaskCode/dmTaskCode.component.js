// LINT_TAG B20888230C08C95991FE854359767A11B0FFB08FF06DF823A88E2A3B16D5B01B
'use strict';
import template from './dmTaskCode.html!text';
import controller from './dmTaskCode.controller';

let dmTaskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeComponent;