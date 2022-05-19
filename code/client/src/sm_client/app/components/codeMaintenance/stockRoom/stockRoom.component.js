// LINT_TAG 9C6FCB4FBF513BF4E6CE11B40B9BD9B8CEB1EF45DE8BE0AB1733CE4494DCEA75
'use strict';
import template from './stockRoom.html-modified.js';
import controller from './stockRoom.controller';

let stockRoomComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomComponent;
