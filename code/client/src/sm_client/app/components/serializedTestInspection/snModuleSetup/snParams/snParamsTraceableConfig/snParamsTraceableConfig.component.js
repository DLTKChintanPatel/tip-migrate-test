// LINT_TAG 859122F5A866F26F93AC8689B8A8A004DFAE7CF9D635983493A955159B9E79CC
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
