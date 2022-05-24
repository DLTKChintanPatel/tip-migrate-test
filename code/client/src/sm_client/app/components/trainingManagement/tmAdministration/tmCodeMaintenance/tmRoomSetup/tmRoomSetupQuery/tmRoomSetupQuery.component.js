// LINT_TAG B545826137E9D7672E19D78456FA376B01351736797E0743D51ACE7457A6C5C1
'use strict';
import template from './tmRoomSetupQuery.html-modified.js';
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
