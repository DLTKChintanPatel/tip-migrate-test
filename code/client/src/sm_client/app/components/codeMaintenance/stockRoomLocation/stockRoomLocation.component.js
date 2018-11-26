// LINT_TAG 446467D71E5D60F946F5F2805DC5939335D045547AA2C59BF581CECDCC6CDE6F
'use strict';
import template from './stockRoomLocation.html!text';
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
