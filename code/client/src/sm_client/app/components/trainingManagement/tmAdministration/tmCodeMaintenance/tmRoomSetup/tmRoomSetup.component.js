// LINT_TAG 415B927F7266C147F65D6E6FB1FD844C96B851C3ADE0264669F78922C9894358
'use strict';
import template from './tmRoomSetup.html-modified.js';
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