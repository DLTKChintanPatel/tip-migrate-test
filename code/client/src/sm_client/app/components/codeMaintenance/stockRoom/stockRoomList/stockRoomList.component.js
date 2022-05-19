// LINT_TAG A253192C52332286A163970642A56BCD79B0344F7588602280C33C4C8744416B
'use strict';
import template from './stockRoomList.html-modified.js';
import controller from './stockRoomList.controller';

let stockRoomListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomListComponent;
