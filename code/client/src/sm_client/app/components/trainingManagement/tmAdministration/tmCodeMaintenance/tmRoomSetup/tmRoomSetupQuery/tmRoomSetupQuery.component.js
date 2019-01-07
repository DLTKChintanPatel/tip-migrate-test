// LINT_TAG 893DC21ED6025326E92EABD0EA9AE0DFB9C474506DFA9AE87776F85E2EE6D84C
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
