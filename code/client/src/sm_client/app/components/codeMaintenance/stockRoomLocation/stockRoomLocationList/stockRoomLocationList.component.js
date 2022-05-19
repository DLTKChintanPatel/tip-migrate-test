// LINT_TAG D7F822EBC1F44A83CF7B272EEF366528BA9D07200841CB39F0547CD714646243
'use strict';
import template from './stockRoomLocationList.html-modified.js';
import controller from './stockRoomLocationList.controller';

let stockRoomLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationListComponent;
