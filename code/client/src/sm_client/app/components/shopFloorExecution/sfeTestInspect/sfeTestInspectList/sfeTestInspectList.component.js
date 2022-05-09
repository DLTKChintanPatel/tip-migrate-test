'use strict';
import template from './sfeTestInspectList.html';
import controller from './sfeTestInspectList.controller';

let sfeTestInspectListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeTestInspectListComponent;
