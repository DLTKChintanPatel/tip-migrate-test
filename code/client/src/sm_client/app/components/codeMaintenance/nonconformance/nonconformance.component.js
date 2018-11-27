// LINT_TAG 23BCF6F4B25A3D510EB9A8BEF3B49378F1D0B11F5575D0FD81E56FEB5034055D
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