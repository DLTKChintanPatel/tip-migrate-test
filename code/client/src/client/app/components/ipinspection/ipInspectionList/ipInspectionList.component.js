'use strict';
import template from './ipinspectionlist.html!text';
import controller from './ipinspectionlist.controller';
import './ipinspectionlist.css!';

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
