// LINT_TAG AE2F6178E07911E000172302369F11CDF681B6888924D0405F3B146F19791450
'use strict';
import template from './snParamsOperationRoutes.html!text';
import controller from './snParamsOperationRoutes.controller';

let snParamsOperationRoutesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsOperationRoutesComponent;
