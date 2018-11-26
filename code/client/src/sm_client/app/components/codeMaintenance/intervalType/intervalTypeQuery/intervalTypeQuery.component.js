// LINT_TAG A7CAAA9823B471A0FA822C79E5B9C2CF7E0DF6095041E4233AA3E9E3288A5DFD
'use strict';
import template from './intervalTypeQuery.html!text';
import controller from './intervalTypeQuery.controller';

let intervalTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeQueryComponent;
