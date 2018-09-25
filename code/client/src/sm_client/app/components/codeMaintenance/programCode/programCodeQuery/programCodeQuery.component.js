// LINT_TAG FACCA025C01EB9605D8426F0D23EB20515B94BCEF5576B9A6835EF39FF64797B
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
