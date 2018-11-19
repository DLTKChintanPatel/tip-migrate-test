// LINT_TAG C51319318E77C0A4B520D2855430FA7C6C8F13A0DDFB393A8F0DFC9CBECB27FC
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
