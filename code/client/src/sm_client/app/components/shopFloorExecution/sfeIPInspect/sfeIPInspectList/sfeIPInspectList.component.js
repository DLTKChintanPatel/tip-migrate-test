'use strict';
import template from './sfeIPInspectList.html!text';
import controller from './sfeIPInspectList.controller';

let sfeIPInspectListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeIPInspectListComponent;
