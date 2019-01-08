// LINT_TAG C89D87D38EDF1B90F3840C0AC15DA82020652B6B7FD9B51CBA51FA9397D61F56
'use strict';
import template from './tmRoomSetupQuery.html!text';
import controller from './tmRoomSetupQuery.controller';

let tmRoomSetupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmRoomSetupQueryComponent;
