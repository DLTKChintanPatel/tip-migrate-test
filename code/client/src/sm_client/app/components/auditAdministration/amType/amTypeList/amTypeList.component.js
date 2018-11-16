'use strict';
import template from './amTypeList.html!text';
import controller from './amTypeList.controller';

let amTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeListComponent;