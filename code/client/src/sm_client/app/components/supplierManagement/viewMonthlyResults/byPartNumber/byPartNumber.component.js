'use strict';
import template from './byPartNumber.html!text';
import controller from './byPartNumber.controller';

let byPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default byPartNumberComponent;