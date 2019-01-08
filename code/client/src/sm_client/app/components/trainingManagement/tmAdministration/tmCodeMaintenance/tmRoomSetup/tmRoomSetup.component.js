// LINT_TAG 44721CAE3686D409D732D5C536421ABFBB0F59FD2F84ADB93FB867F2BB4D3654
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