// LINT_TAG 264FC35C47A6064E6BC5ED57348E85A2D5B61D5018D6BB1D39F36487DCBFA7F4
'use strict';
import template from './caCategoryQuery.html!text';
import controller from './caCategoryQuery.controller';

let caCategoryQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryQueryComponent;
