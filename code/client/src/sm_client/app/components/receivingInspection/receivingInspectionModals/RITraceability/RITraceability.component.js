// LINT_TAG 378F0D3D54CFF0DBF5D3B61ECA9BD401586A58267AB3E9EE79DC1046BB93DF4
'use strict';
import template from './RITraceability.html!text';
import controller from './RITraceability.controller';

let RITraceabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			saveevent: '@',
			confirmModalYesEvent: '@',
			confirmModalNoEvent: '@',
			warningModalOkEvent: '@'
		},
		bindToController: true
	};
};

export default RITraceabilityComponent;
