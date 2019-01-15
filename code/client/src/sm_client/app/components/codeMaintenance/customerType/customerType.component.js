// LINT_TAG E0DC7232CAD7707607981755BF84A82783131D5882271F1CDA3E5E45CA209D0D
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