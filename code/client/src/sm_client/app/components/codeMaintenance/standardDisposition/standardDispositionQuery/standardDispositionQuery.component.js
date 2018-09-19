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
