// LINT_TAG CCE002440C0CC6977B39A8072949E90E75D22DA00190FD0100842686E0D6C77A
'use strict';
import template from './traceableBOMQuery.html!text';
import controller from './traceableBOMQuery.controller';

let TraceableBOMQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default TraceableBOMQueryComponent;
