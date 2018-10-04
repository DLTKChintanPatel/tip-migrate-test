// LINT_TAG A8E9EB8405F033628F12AEB2A2E3697164158256FFE80F2C7D6933789AB8AAE4
'use strict';
import template from './workShiftList.html!text';
import controller from './workShiftList.controller';

let workShiftListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftListComponent;
