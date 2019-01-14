// LINT_TAG E29F017868602ED92440318D202BD228850F6B9927D120806AE7DEE20636AFDA
'use strict';
import template from './customerType.html!text';
import controller from './customerTypeState.controller';

let customerTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeComponent;