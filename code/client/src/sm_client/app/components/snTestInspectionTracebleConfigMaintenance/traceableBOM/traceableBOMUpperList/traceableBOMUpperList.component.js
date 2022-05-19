// LINT_TAG 196B1F8445B8D6572546E6141F8946197514E4D11EF9AE7AF9EC65FB50E2B02E
'use strict';
import template from './traceableBOMUpperList.html-modified.js';
import controller from './traceableBOMUpperList.controller';

let TraceableBOMUpperListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default TraceableBOMUpperListComponent;
