// LINT_TAG DDC611F5F5552C85A591FE9D14C51E5BA1917C322E13BAAA198E6630A9141214
'use strict';
import template from './chEscalationQuery.html!text';
import controller from './chEscalationQuery.controller';

let chEscalationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationQueryComponent;
