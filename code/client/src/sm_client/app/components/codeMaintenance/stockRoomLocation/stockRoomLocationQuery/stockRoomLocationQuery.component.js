// LINT_TAG DC9B319BF483014E21816B790FFF40A260D9549ABF4757AA2A95DC082B7A866F
'use strict';
import template from './stockRoomLocationQuery.html!text';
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
