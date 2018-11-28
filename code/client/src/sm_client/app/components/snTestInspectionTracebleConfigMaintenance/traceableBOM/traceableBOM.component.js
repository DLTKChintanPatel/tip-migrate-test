// LINT_TAG 59E001EBB35CE3905AF79A6FC478873FE5CD28FA3B1CC1A971AF6F70ADF12860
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
