// LINT_TAG D9736B876497F4F26B83C0F4FAAFA62F9F235D910440951F36031DF977FFCAF1
'use strict';
import template from './RISerialNumber.html!text';
import controller from './RISerialNumber.controller';

let RISerialNumberComponent = function(){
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

export default RISerialNumberComponent;
