'use strict';
import template from './sfeTestInspection.html!text';
import controller from './sfeTestInspection.controller';

let sfeTestInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeTestInspectionComponent;
