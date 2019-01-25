// LINT_TAG 8651BB2BB272FE08795547A03ED10DA018FCB6C7F8DE3C996FB91C52F4E334E7
'use strict';
import template from './chEscalationList.html!text';
import controller from './chEscalationList.controller';

let chEscalationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationListComponent;
