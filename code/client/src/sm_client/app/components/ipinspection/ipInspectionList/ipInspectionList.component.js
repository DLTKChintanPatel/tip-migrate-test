'use strict';
import template from './ipinspectionlist.html!text';
import controller from './ipinspectionlist.controller';

let ipInspectionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectionListComponent;
