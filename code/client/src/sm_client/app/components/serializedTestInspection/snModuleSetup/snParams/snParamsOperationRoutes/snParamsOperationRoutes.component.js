// LINT_TAG 52E80AA264BDD0DF3CA1C846EA7D74605030B4323BAF9592BBD31B7C0291B8AF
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
