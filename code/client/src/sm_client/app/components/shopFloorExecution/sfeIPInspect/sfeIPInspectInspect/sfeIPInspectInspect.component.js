'use strict';
import template from './sfeIPInspectInspect.html!text';
import controller from './sfeIPInspectInspect.controller';

let sfeIPInspectInspectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeIPInspectInspectComponent;
