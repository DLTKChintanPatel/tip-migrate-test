'use strict';
import template from './sfeIPInspectIdent.html!text';
import controller from './sfeIPInspectIdent.controller';

let sfeIPInspectIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeIPInspectIdentComponent;
