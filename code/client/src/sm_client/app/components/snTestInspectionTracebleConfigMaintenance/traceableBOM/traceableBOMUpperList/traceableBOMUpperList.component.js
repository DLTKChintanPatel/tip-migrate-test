// LINT_TAG C9FE5E1C1CBF64B8A7E40E6987B28A973118FF184731842FC48C61E35F2A5B0D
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
