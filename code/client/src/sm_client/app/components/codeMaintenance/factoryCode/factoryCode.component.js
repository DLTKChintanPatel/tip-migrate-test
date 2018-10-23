// LINT_TAG 40B55CA981E5F628E405FC8509F9BC9614FB418392ECC9055D41118EDC5A3A19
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
