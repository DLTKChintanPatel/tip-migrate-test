// LINT_TAG 42998058B40AD5E2E3BB0646E1770F383C5D452DB54D576B46005D235597C4F9
'use strict';
import template from './standardTextQuery.html!text';
import controller from './standardTextQuery.controller';

let standardTextQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextQueryComponent;
