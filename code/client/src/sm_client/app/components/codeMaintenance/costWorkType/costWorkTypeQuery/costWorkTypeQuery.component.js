// LINT_TAG CC6475EFF5DE4AFEF7BC01511128ED11C0A89DD7A6314D2AEFB923F3359ABA27
'use strict';
import template from './costWorkTypeQuery.html!text';
import controller from './costWorkTypeQuery.controller';

let costWorkTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeQueryComponent;
