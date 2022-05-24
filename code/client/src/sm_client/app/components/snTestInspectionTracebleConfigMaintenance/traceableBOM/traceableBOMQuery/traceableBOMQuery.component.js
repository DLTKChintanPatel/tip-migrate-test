// LINT_TAG 36791B626A600223643C3B78E01809E2CA19F3DCE99A128CABCECE94CEC37B2B
'use strict';
import template from './traceableBOMQuery.html-modified.js';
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
