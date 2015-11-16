'use strict';
import template from './ipInspection.html!text';
import controller from './ipInspection.controller';
import './ipInspection.css!';

let ipInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectionComponent;
