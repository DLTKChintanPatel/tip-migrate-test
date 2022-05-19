// LINT_TAG FED06F84F87DA97741830243FA12CCA6B1DF461F23DCBB696E8124D440F99759
'use strict';
import template from './stockRoomLocation.html-modified.js';
import controller from './stockRoomLocation.controller';

let stockRoomLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationComponent;
