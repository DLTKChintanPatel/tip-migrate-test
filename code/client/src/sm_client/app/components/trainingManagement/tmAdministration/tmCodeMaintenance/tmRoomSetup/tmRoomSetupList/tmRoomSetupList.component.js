// LINT_TAG F5976CF13281C7904D448E1D75186497E27ACD96326CBB2F9F54B6BDFAEB285F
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

