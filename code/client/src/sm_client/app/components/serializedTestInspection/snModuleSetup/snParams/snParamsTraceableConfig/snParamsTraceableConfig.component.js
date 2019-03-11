// LINT_TAG 51951538684C5773248AEABEAA2575D85DDE50C1A04F0E3CC45DACBDA6E27491
'use strict';
import template from './snParamsTraceableConfig.html!text';
import controller from './snParamsTraceableConfig.controller';

let snParamsTraceableConfigComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsTraceableConfigComponent;
