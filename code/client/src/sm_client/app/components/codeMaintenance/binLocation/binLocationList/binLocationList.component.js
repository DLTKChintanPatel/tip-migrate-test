'use strict';
import template from './binLocationList.html!text';
import controller from './binLocationList.controller';

let binLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default binLocationListComponent;
