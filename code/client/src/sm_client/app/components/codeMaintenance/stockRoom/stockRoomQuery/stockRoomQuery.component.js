// LINT_TAG 647F38CC7076E738FC295F4A1935792428791674C3321EBE774F48AC7816C53B
'use strict';
import template from './stockRoomQuery.html!text';
import controller from './stockRoomQuery.controller';

let stockRoomQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomQueryComponent;
