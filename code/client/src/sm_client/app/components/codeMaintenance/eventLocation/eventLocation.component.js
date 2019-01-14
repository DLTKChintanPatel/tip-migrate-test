// LINT_TAG 1B6EA00B8558C2A5DC60AA105A1668F5BABCA2724A15DDBD18BBE6863FFE1B99
'use strict';
import template from './eventLocation.html!text';
import controller from './eventLocationState.controller';

let eventLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationComponent;