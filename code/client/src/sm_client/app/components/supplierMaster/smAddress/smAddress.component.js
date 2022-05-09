'use strict';
import template from './smAddress.html';
import controller from './smAddress.controller';

let smAddressComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smAddressComponent;
