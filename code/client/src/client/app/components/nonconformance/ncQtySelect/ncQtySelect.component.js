'use strict';
import template from './ncQtySelect.html!text';
import controller from './ncQtySelect.controller';

let ncQtySelectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncQtySelectComponent;
