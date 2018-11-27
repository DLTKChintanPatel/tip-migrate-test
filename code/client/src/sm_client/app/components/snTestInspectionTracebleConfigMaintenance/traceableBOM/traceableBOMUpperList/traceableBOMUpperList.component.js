// LINT_TAG 84CD318E3E6D507E8888F40545BD0640B1973E45C5EE26F863049595190F18E8
'use strict';
import template from './traceableBOMUpperList.html!text';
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
