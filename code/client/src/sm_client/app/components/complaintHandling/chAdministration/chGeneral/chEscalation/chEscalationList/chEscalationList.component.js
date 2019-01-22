// LINT_TAG C55C4258955C8CD97DD4F2CE5656135AAFBAB84ECC24DFC4395B8A85F7111DF3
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
