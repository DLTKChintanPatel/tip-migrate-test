// LINT_TAG 8D4850A8E4EA269CC1FFA179BAB36DAE33C4C19C4B5B38A1B639AB7B38329AD1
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
