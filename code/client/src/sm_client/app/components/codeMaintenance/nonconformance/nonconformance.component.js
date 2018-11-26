'use strict';
import template from './nonconformance.html!text';
import controller from './nonconformanceState.controller';

let nonconformanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nonconformanceComponent;