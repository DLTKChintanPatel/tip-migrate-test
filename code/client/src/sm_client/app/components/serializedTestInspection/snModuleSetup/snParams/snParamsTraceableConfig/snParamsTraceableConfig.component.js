// LINT_TAG CA0E0DB3B834B7E1E74DFAC9F1F06265C13ACF57750E2950933B2C5DC054A466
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
