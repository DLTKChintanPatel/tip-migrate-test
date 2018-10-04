// LINT_TAG 8DE733F35547B9234C30AEF6D6FCD33D1BA68CBD4951A44788CBA1AF5A86CF77
'use strict';
import template from './standardDispositionQuery.html!text';
import controller from './standardDispositionQuery.controller';

let standardDispositionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionQueryComponent;
