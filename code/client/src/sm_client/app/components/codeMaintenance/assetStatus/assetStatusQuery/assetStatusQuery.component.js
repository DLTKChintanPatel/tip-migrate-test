// LINT_TAG 78C464B421C5AB45E44C342F5CD355A61EB9E2D673F118EF92B4419FDB837920
'use strict';
import template from './assetStatusQuery.html!text';
import controller from './assetStatusQuery.controller';

let assetStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusQueryComponent;
