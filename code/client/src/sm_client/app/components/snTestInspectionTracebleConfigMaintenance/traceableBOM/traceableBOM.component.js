// LINT_TAG 200740AACC38EF0A8B2EFD81E5214B10E91BD419C6869E5321DAB235C05540A4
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
