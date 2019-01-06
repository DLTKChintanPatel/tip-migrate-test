// LINT_TAG 2960298E70DCBAC44B0482BF3F5FC8B36A924CBBF64A315369CAF8CB8E98078A
'use strict';
import template from './tmRoomSetupList.html!text';
import controller from './tmRoomSetupList.controller';

let tmRoomSetupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmRoomSetupListComponent;

