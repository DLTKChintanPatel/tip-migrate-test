// LINT_TAG 551011265D4F1EE4F894185BAE2F208E9086C5824FF5C32E61D4D83EAC87BB70
'use strict';
import template from './stockRoomLocationQuery.html-modified.js';
import controller from './stockRoomLocationQuery.controller';

let stockRoomLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationQueryComponent;
