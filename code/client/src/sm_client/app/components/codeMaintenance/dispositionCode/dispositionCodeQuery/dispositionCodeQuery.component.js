'use strict';
import template from './dispositionCodeQuery.html!text';
import controller from './dispositionCodeQuery.controller';

let dispositionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeQueryComponent;
