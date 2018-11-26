// LINT_TAG E4C04C4D563951A435690FFE4E7FBA62C0C0DA55792FA3D310942830A007B942
'use strict';
import template from './stockRoomList.html!text';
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
