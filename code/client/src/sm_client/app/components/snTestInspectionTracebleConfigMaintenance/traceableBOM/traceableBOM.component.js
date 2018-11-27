// LINT_TAG 23BDB011E843F163CD251F4F0B47D89229A79D82B530A3C98742CF2189AE1AEA
'use strict';
import template from './traceableBOM.html!text';
import controller from './traceableBOMState.controller';

let TraceableBOMComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default TraceableBOMComponent;
