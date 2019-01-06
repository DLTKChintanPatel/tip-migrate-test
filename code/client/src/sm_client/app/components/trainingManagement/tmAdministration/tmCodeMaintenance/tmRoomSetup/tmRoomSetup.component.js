// LINT_TAG AAFAD71BB2C91388D0DC8A04636CD641C4360C519313A78F7605DFFFBD4AD1DB
'use strict';
import template from './tmRoomSetup.html!text';
import controller from './tmRoomSetup.controller';

let tmRoomSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmRoomSetupComponent;