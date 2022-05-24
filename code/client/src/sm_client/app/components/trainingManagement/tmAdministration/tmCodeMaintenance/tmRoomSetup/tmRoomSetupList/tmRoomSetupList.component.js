// LINT_TAG 2BEBDAE5475B913108AF509F6CAD759F23A38AA8C7B4C9600032A7BDD89C6BBC
'use strict';
import template from './tmRoomSetupList.html-modified.js';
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

