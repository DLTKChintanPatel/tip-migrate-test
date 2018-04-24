'use strict';
import template from './sfeIPInspectResult.html!text';
import controller from './sfeIPInspectResult.controller';

let sfeIPInspectResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeIPInspectResultComponent;
