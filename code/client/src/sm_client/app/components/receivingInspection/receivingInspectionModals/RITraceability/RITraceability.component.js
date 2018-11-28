// LINT_TAG C42A0E0B1B58FAA4594625B00C8BAF52F3D5C3FD21CE2045BC4069B6F956328C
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
