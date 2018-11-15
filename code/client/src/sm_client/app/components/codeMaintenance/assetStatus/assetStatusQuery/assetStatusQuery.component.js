// LINT_TAG 12B94FDCEAE29D1D2353D8FD48A8EF1F50BA14E43209089E9E6A5E4293F803E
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
