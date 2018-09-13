'use strict';
import template from './dispositionCodeList.html!text';
import controller from './dispositionCodeList.controller';

let dispositionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeListComponent;
